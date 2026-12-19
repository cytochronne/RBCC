"""Run python -m deploy.phone.build PATH in a checkout with a current mobile bundle."""

import argparse
from pathlib import Path

from . import assets

if __name__ == "__main__":
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("destination", type=Path)
    out = args.parse_args().destination
    out.mkdir(exist_ok=True, parents=True)
    for name, data in assets().items():
        (out / name).write_bytes(data)
    (out / ".nojekyll").touch()
    # Avoid replacing any ongoing live session, QR code or handout.
    if not (out / "session.json").exists():
        (out / "session.json").write_text('{"live":false}\n')
