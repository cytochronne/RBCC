"""Traveller inputs and incremental edits shared by the editor and LLM tools."""

from typing import Literal
from pydantic import BaseModel, ConfigDict, Field, model_validator, field_validator

from .airport import CAT, FLIGHTS, FLIGHT_IDS, ORIGINS, STOPS, TYPES, DEFAULT_FLIGHT, DEFAULT_START

CLOCK = r"^(?:[01]\d|2[0-3]):[0-5]\d$"
STAGES = {"checkin", "bag", "security", "border", "scan", "board"}


class Window(BaseModel):
    model_config = ConfigDict(extra="forbid")
    start: str = Field(pattern=CLOCK)
    end: str = Field(pattern=CLOCK)


class Activity(BaseModel):
    model_config = ConfigDict(extra="forbid")
    id: str = Field(min_length=1, max_length=64)
    type: str = Field("", json_schema_extra={"enum": TYPES})
    facility_id: str = Field("", json_schema_extra={"enum": sorted(STOPS)})
    duration_min: int = Field(ge=0, le=1440)
    min_duration_min: int | None = Field(None, ge=0)
    max_duration_min: int | None = Field(None, ge=0)
    after: list[str] = Field(default_factory=list)
    before: list[str] = Field(default_factory=list)
    required: bool = True
    priority: int = Field(5, ge=1, le=10)
    time_window: Window | None = None
    can_overlap: bool = False

    @model_validator(mode="before")
    @classmethod
    def normalize(cls, value):
        data = dict(value)
        if "optional" in data:
            data["required"] = not data.pop("optional")
        if "facility_type" in data:
            data["type"] = data.pop("facility_type")
        return data

    @model_validator(mode="after")
    def validate_activity(self):
        if self.id in STAGES or self.id == "origin":
            raise ValueError("Use a unique stop ID.")
        if self.facility_id:
            station = STOPS.get(self.facility_id)
            if not station or self.type and station["type"] != self.type:
                raise ValueError(f"{self.facility_id} is not a matching location.")
            self.type = station["type"]
        if self.type not in TYPES:
            raise ValueError("Choose a type or location from the airport directory.")
        if self.min_duration_min is None:
            self.min_duration_min = self.duration_min
        if self.max_duration_min is None:
            self.max_duration_min = self.duration_min
        if not self.min_duration_min <= self.duration_min <= self.max_duration_min <= 1440:
            raise ValueError("Check the minimum, preferred and maximum duration.")
        if self.time_window and self.time_window.start >= self.time_window.end:
            raise ValueError("The time window must end after it starts.")
        return self


class Profile(BaseModel):
    model_config = ConfigDict(extra="forbid")
    flight: str = Field(DEFAULT_FLIGHT, json_schema_extra={"enum": list(FLIGHTS)})
    scenario: str = Field(
        next(iter(CAT["scenarios"])), json_schema_extra={"enum": list(CAT["scenarios"])}
    )
    origin: str = Field(ORIGINS[0], json_schema_extra={"enum": ORIGINS})
    start: str = Field(DEFAULT_START, pattern=CLOCK)
    speed: float = Field(0.8, ge=0.5, le=2)
    step_free: bool = True
    bag: bool = True
    online: bool = False
    counter_bag: bool = Field(False, description="Handle standard bags at staffed check-in when available.")
    activities: list[Activity] = Field(default_factory=list)
    buffer: int = Field(10, ge=0, le=120)
    strict_buffer: bool = False
    prefer: Literal["time", "walk", "wait"] = "time"

    @field_validator("flight")
    @classmethod
    def resolve_flight(cls, flight):
        if flight not in FLIGHT_IDS:
            raise ValueError("Choose a flight from the schedule.")
        return FLIGHT_IDS[flight]

    @model_validator(mode="after")
    def validate_profile(self):
        if self.origin not in ORIGINS or self.scenario not in CAT["scenarios"]:
            raise ValueError("Unknown starting point or traffic scenario.")
        if not CAT["start"] <= self.start <= CAT["end"]:
            raise ValueError("The arrival time falls outside the simulated day.")
        ids = {a.id for a in self.activities}
        if len(ids) != len(self.activities):
            raise ValueError("Each stop needs its own ID.")
        for a in self.activities:
            missing = set(a.before + a.after) - ids - STAGES
            if missing:
                raise ValueError("Unknown step " + ", ".join(sorted(missing)))
        return self


def edit_profile(base, changes):
    """An explicit activities array replaces the list. A patch keeps unrelated stops."""
    if "wheelchair" in changes or "_access" in changes:
        raise ValueError("This setting cannot be changed through trip commands.")
    data = base | changes
    remove = set(data.pop("remove_activities", []))
    edits = data.pop("upsert_activities", [])
    if remove or edits:
        items = {a["id"]: a for a in data["activities"] if a["id"] not in remove}
        for edit in edits:
            key = edit["id"]
            old = items.get(key, {})
            if "facility_id" in edit and edit["facility_id"]:
                old = {k: v for k, v in old.items() if k != "type"}
            elif "type" in edit or "facility_type" in edit:
                old = {k: v for k, v in old.items() if k != "facility_id"}
            if "duration_min" in edit and old.get("duration_min") != edit["duration_min"]:
                old = {
                    k: v
                    for k, v in old.items()
                    if k not in ("min_duration_min", "max_duration_min")
                }
            items[key] = old | edit
        data["activities"] = [
            a | {k: [x for x in a.get(k, []) if x not in remove] for k in ("before", "after")}
            for a in items.values()
        ]
    return Profile.model_validate(data, strict=True).model_dump()
