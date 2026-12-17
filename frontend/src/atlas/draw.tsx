import { useState, useRef, useLayoutEffect, useMemo, type PointerEvent } from "react";
import {
  TrainFront,
  TramFront,
  Car,
  BusFront,
  ParkingSquare,
  Plane,
  ArrowUpDown,
  MoveUpRight,
  ArrowRight,
  Coffee,
  ShoppingBag,
  Baby,
  GlassWater,
  Accessibility,
  Armchair,
  ShieldCheck,
  BriefcaseMedical,
  Ticket,
  Contact,
  Store,
  PlaneLanding,
  BaggageClaim,
  Building2,
  Route,
  Plus,
  Minus,
  Scan,
  Check,
  Layers,
  type LucideIcon,
} from "lucide-react";
import {
  banks,
  terminalOf,
  node,
  links,
  places,
  sceneName,
  groups,
  gateColumns,
  corridorY,
  lobbyCenters,
  securityX,
  type T,
  type Scene,
  type Place,
  type XY,
  type Kind,
} from "./network";
import { type Trip, type Options } from "./planner";
export const icons: Record<Kind, LucideIcon> = {
  metro: TramFront,
  train: TrainFront,
  shuttle: BusFront,
  bus: BusFront,
  car: Car,
  taxi: Car,
  park: ParkingSquare,
  terminal: Building2,
  lift: ArrowUpDown,
  escalator: MoveUpRight,
  belt: ArrowRight,
  counter: Ticket,
  security: ShieldCheck,
  border: Contact,
  gate: Plane,
  arrival: PlaneLanding,
  baggage: BaggageClaim,
  help: Accessibility,
  wc: Accessibility,
  baby: Baby,
  water: GlassWater,
  lounge: Armchair,
  cafe: Coffee,
  duty: ShoppingBag,
  shop: Store,
  aid: BriefcaseMedical,
  path: Route,
};
const n = (len: number) => Array.from({ length: len }, (_, i) => i);
const pts = (coords: XY[]) => coords.map((p) => p.join(",")).join(" ");
export const colors: Partial<Record<Kind, string>> = {
  metro: "#e67827",
  train: "#8053ba",
  bus: "#4279bb",
  shuttle: "#006f68",
  taxi: "#af6720",
  car: "#576c8d",
  park: "#5478ae",
  lift: "#007873",
  belt: "#087968",
  escalator: "#4467c0",
  security: "#ad5d17",
  border: "#8352b5",
  gate: "#295988",
  cafe: "#a65416",
  baby: "#ad5485",
  duty: "#8652ab",
  shop: "#8e5427",
  help: "#007f70",
  aid: "#bb4751",
  wc: "#267383",
};
const dark = "#193245";
function Defs() {
  return (
    <defs>
      <pattern id="tiles" width="24" height="24" patternUnits="userSpaceOnUse">
        <rect width="24" height="24" fill="#fff" />
        <path d="M24 0H0V24" fill="none" stroke="#eef2f4" strokeWidth="1.5" />
      </pattern>
      <pattern
        id="closed"
        width="12"
        height="12"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(38)"
      >
        <rect width="12" height="12" fill="#eaf0f1" />
        <path stroke="#d9e3e6" strokeWidth="4" d="M2 0V12" />
      </pattern>
      <pattern id="park" width="16" height="28" patternUnits="userSpaceOnUse">
        <rect width="16" height="28" fill="#b5c6cd" />
        <path d="M0 0V24H16V0" fill="none" stroke="#edf6fa" strokeWidth="1.4" />
        <rect x="3" y="3" width="10" height="18" rx="3" fill="#f3fbfa" />
      </pattern>
      <pattern id="grass" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M0 14H28" stroke="#bddad1" opacity=".32" strokeWidth="14" />
      </pattern>
      <pattern id="tread" width="8" height="12" patternUnits="userSpaceOnUse">
        <path d="M3 0V12" stroke="#49ac9d" strokeWidth="4" />
      </pattern>
      <g id="aircraft">
        <path
          d="M0 -31Q4 -31 4 -19L4 -9 27 6 27 11 4 4 3 20 12 26 12 29 0 26 -12 29 -12 26 -3 20 -4 4 -27 11 -27 6 -4 -9 -4 -19Q-4 -31 0 -31Z"
          fill="white"
          stroke="#abc1c9"
          strokeWidth="1.5"
        />
        <path d="M0 14V27M-25 9V5M25 9V5" stroke="#4e8391" strokeWidth="3" />
      </g>
      <g id="tree">
        <circle r="5.5" fill="#78b4a4" />
        <circle cx="-1.5" cy="-2" r="4.1" fill="#94cead" />
      </g>
      <g id="seats">
        {n(6).map((i) => (
          <rect key={i} x={i * 9} width="7" height="10" rx="2" fill="#9eb5c7" />
        ))}
        <path stroke="#7898ae" strokeWidth="2" d="M0 1H52" />
      </g>
    </defs>
  );
}
function Building({ d, closed = false }: { d: string; closed?: boolean }) {
  return (
    <g strokeLinejoin="round">
      <path d={d} stroke="#b7cbd2" fill="#b7cbd2" strokeWidth="5" transform="translate(0 6)" />
      <path
        d={d}
        stroke={closed ? "#b4c2c8" : "#82a4b4"}
        strokeWidth="2.4"
        fill={closed ? "url(#closed)" : "url(#tiles)"}
      />
      <path
        d={d}
        fill="none"
        stroke={closed ? "#c4ced1" : "#5489a2"}
        opacity=".45"
        strokeWidth="1.7"
        transform="translate(0 -2)"
      />
    </g>
  );
}
function AirportGround() {
  const d2 =
    "M234 140L207 94H143V68H224L260 114H465L502 68H582V94H516L492 141V186H577V211H493V230H460V201H432V220H296V202H262V239H233V211H161V186H234Z";
  const d1 =
    "M271 427H326V396H423V427H473V389H550V416H496V505H553V532H473V473H423V508H326V473H271V542H191V515H245V410H187V385H271Z";
  const d3 =
    "M852 502Q823 470 808 418L782 407L801 387L841 409L871 460L886 398L861 369L882 352L918 390L911 460L966 426L982 381L1009 386L991 448L937 484L983 508L1041 464L1071 481L1002 544L977 544L1008 599L987 617L944 566Q890 609 837 561L790 612L764 593L818 534L755 505L728 478L749 455L790 483Z";
  return (
    <g>
      <rect x="-1000" y="-800" width="3300" height="2500" fill="#e4f0eb" />
      <rect x="-1000" y="-800" width="3300" height="2500" opacity=".5" fill="url(#grass)" />
      <path
        d="M-80 622Q155 550 306 623T663 648Q845 672 1220 628"
        stroke="#b6dfe5"
        strokeWidth="35"
        fill="none"
      />
      <path
        d="M-100 620Q155 548 306 621T663 646Q845 670 1220 626"
        stroke="#d7ecec"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M25 -100H624V244L560 289H202L90 212ZM88 359L488 329L600 379V605H81ZM685 326L1087 281L1243 412V641L901 656L689 579Z"
        fill="#d6e2e6"
        stroke="#cbdade"
        strokeWidth="5"
      />
      <g fill="none" strokeLinecap="round">
        {[
          "M22 -30V834",
          "M1176 -70V850",
          "M797 -100V227L1146 370",
          "M45 600H444L588 603",
          "M77 42H575",
          "M140 276V358H461",
          "M867 285L1179 284",
        ].map((d, i) => (
          <g key={d}>
            <path d={d} stroke="#c0d3d7" strokeWidth={i < 2 ? 30 : 13} />
            <path d={d} stroke="#f6faf8" strokeWidth={i < 2 ? 2.8 : 1.8} strokeDasharray="14 10" />
          </g>
        ))}
        {[
          "M560 865V668Q560 614 591 586L645 531V261L616 226V-55",
          "M622 863V675L680 625H1083Q1128 625 1128 579V310Q1128 249 1072 249H867L761 158H679L627 207",
          "M105 342L285 337L432 320Q577 311 604 364L655 424",
          "M270 321L225 289L104 290Q64 289 64 255V148Q64 107 97 107H231",
          "M367 293L486 221H598L670 289",
          "M342 687L500 687Q576 687 603 623L655 571H729L804 648",
          "M350 552H466L541 588H706",
          "M675 307L761 221H903L1091 151Q1128 135 1128 33V-100",
        ].map((d) => (
          <g key={d}>
            <path stroke="#c1d3d5" strokeWidth="20" d={d} />
            <path stroke="#fff" strokeWidth="15" d={d} />
            <path d={d} stroke="#bfd1d4" strokeWidth="1.6" strokeDasharray="10 6" />
          </g>
        ))}
      </g>
      {[
        [99, 255, 5],
        [331, 321, 5],
        [488, 640, 6],
        [719, 505, 7],
        [826, 230, 8],
        [1071, 682, 6],
        [255, 583, 7],
        [841, 86, 8],
        [393, 572, 7],
        [890, 284, 4],
      ].map(([x, y, count]) => (
        <g key={x}>
          {n(count).map((i) => (
            <use key={i} href="#tree" x={x + 15 * i} y={y + (i % 3) * 7} />
          ))}
        </g>
      ))}
      {[
        [447, 339, 105, 50],
        [1090, 396, 94, 82],
        [185, 312, 80, 40],
        [773, 665, 97, 50],
      ].map(([x, y, w, h]) => (
        <rect
          key={x}
          x={x - w / 2}
          y={y - h / 2}
          width={w}
          height={h}
          rx="8"
          fill="url(#park)"
          stroke="#bbced1"
          strokeWidth="3"
        />
      ))}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {links
          .filter(
            (e) =>
              node[e.a].s === "CAN" &&
              node[e.b].s === "CAN" &&
              ["metro", "train", "shuttle", "bus"].includes(e.mode) &&
              e.a < e.b,
          )
          .map((e) => {
            const color =
              e.mode === "metro"
                ? "#dc8631"
                : e.mode === "train"
                  ? "#8968bd"
                  : e.mode === "bus"
                    ? "#437bb0"
                    : "#158579";
            return (
              <g key={e.id}>
                <polyline points={pts(e.line)} stroke="white" strokeWidth="10" />
                <polyline
                  points={pts(e.line)}
                  stroke={color}
                  strokeWidth={e.mode === "bus" ? 3 : 5}
                  strokeDasharray={e.mode === "bus" ? "7 7" : ""}
                />
              </g>
            );
          })}
      </g>
      <Building d={d2} />
      <Building d={d1} closed />
      <Building d={d3} />
      <path d="M241 142L268 121H464L487 145V198H242Z" fill="#b9dedf" />
      <path d="M819 505Q892 453 973 516L941 558Q884 588 840 544Z" fill="#afdcd9" />
      <g fill="none" stroke="#6c9ca7" strokeWidth="2">
        {n(11).map((i) => (
          <path key={i} d={"M" + (266 + i * 19) + " 126v65"} />
        ))}
      </g>
      {[
        [151, 48, 180],
        [200, 47, 180],
        [531, 44, 180],
        [577, 44, 180],
        [200, 224, 0],
        [530, 232, 0],
        [791, 372, 160],
        [834, 365, -160],
        [911, 343, 180],
        [975, 357, 180],
        [1040, 401, 90],
        [1107, 476, -90],
        [1063, 552, -90],
        [758, 534, 90],
        [715, 438, 110],
        [830, 594, 8],
      ].map(([x, y, r]) => (
        <use
          key={x}
          href="#aircraft"
          transform={"translate(" + x + " " + y + ") rotate(" + r + ") scale(.62)"}
        />
      ))}
      <g fill="#859fa4" fontSize="13" textAnchor="middle" fontWeight="600" letterSpacing="2">
        <text x="379" y="548" letterSpacing="0" fill="#657c87">
          机场南 / 白云机场南 · 不换乘
        </text>
        <text x="875" y="119">
          东侧飞行区
        </text>
        <text x="695" y="710">
          机场高速
        </text>
        <text x="385" y="38">
          北 侧 站 坪
        </text>
        <text x="898" y="311">
          东 侧 站 坪
        </text>
        <text x="815" y="315" fill="#386683" letterSpacing="0">
          楼间接驳
        </text>
      </g>
      <g transform="translate(832 169)" fill="#719593">
        <circle r="27" fill="#d1e6db" />
        <Plane size={32} x="-16" y="-16" />
        <text y="52" textAnchor="middle" fontSize="14" letterSpacing="2">
          白云机场 · CAN
        </text>
      </g>
    </g>
  );
}
function Shell({ t }: { t: T }) {
  return (
    <Building
      d={
        t === "T2"
          ? "M48 738V244L79 202V50H1120V202L1152 244V738H775L731 763H469L426 738Z"
          : "M41 721V225Q54 105 139 53Q596 12 1060 53Q1158 109 1158 225V721L902 738Q600 799 298 738Z"
      }
    />
  );
}
function Hall({ t }: { t: T }) {
  return (
    <g>
      <Shell t={t} />
      <path d="M600 54V219" stroke="#c3cfd8" strokeDasharray="6 6" strokeWidth="3" />
      <text x="302" y="79" className="zoneTitle">
        国内出发 · 国内安检
      </text>
      <text x="898" y="79" className="zoneTitle">
        国际出发 · 国际安检
      </text>
      <path d="M60 244H1140M65 526H1135" stroke="#e7f0f2" strokeWidth="29" fill="none" />
      {securityX.map((x, i) => (
        <g transform={"translate(" + x + " 127)"} key={i}>
          <rect x="-66" y="-31" width="132" height="68" rx="6" fill="#f8e4c4" stroke="#e5c186" />
          {n(6).map((k) => (
            <g key={k} transform={"translate(" + (k * 20 - 50) + " 0)"}>
              <rect x="-7" y="-27" width="14" height="61" rx="3" fill={k ? "#dbb374" : "#50aba3"} />
              <rect x="-4" y="-26" width="8" height="12" fill="white" />
              <path d="M-5 27H5" stroke="white" strokeWidth="4" />
            </g>
          ))}
          {i >= 3 ? (
            <rect x="-65" y="51" width="130" height="32" rx="4" fill="#e9e5f6" />
          ) : (
            n(5).map((k) => (
              <path
                key={k}
                d={"M" + (k * 24 - 56) + " 49v32h13V49"}
                stroke="#bdcfd5"
                strokeWidth="2"
                fill="none"
              />
            ))
          )}
        </g>
      ))}
      {lobbyCenters(t).map((x, i) => (
        <g key={i} transform={"translate(" + x + " 285)"}>
          <rect
            x="-22"
            y="-9"
            width="44"
            height="181"
            rx="9"
            fill={x < 600 ? "#e2edf9" : "#e7e4f6"}
            stroke={x < 600 ? "#9eb6d8" : "#b4a9db"}
          />
          <rect x="-6" y="4" width="12" height="139" fill="#c2ced6" />
          {n(8).map((j) => (
            <g key={j} transform={"translate(0 " + (j * 18 + 3) + ")"}>
              {[-1, 1].map((d, k) => (
                <g key={d}>
                  <rect
                    x={d * 14 - 6}
                    y="0"
                    width="12"
                    height="14"
                    rx="2"
                    fill={j === 7 ? "#088577" : x < 600 ? "#5482b4" : "#8468bb"}
                  />
                  <text
                    x={d * 14}
                    y="10"
                    fontWeight="600"
                    fontSize="8"
                    textAnchor="middle"
                    fill="white"
                  >
                    {j * 2 + k + 1}
                  </text>
                </g>
              ))}
            </g>
          ))}
          <path d="M-20 195v18h12v-18h15v18h12v-18" stroke="#a3b5c1" strokeWidth="2" fill="none" />
        </g>
      ))}
      <g className="zoneLabel">
        <text x="600" y="258">
          值机岛 · {banks[t].length} 组 / {banks[t].length * 16} 个窗口
        </text>
        <text x="600" y="570">
          出 发 大 厅
        </text>
      </g>
      {n(9).map((i) => (
        <g key={i}>
          <use href="#seats" x={180 + i * 99} y="669" />
          <use href="#tree" x={170 + i * 99} y="677" />
        </g>
      ))}
      <path d="M85 725H425M775 725H1110" stroke="#b1ced9" strokeWidth="11" strokeDasharray="19 8" />
    </g>
  );
}
function Hub({ t, arr }: { t: T; arr: boolean }) {
  return (
    <g>
      <Shell t={t} />
      {arr ? (
        <g>
          {[207, 600, 993].map((x, i) => (
            <g key={x} transform={"translate(" + x + " 0)"}>
              <rect
                x="-145"
                y="161"
                width="290"
                height="218"
                rx="22"
                fill="#f0f4f8"
                stroke="#d7e3ea"
              />
              {n(4).map((j) => (
                <g key={j}>
                  <rect
                    x={-122 + j * 66}
                    y="180"
                    rx="22"
                    width="45"
                    height="124"
                    stroke="#768ea6"
                    strokeWidth="8"
                    fill="#d7e4ea"
                  />
                  <text x={-100 + j * 66} y="246" className="zoneTitle">
                    {i * 4 + j + 1}
                  </text>
                </g>
              ))}
            </g>
          ))}
          <text x="600" y="445" className="zoneTitle">
            到 达 大 厅
          </text>
          <path d="M75 504H1125" strokeWidth="32" stroke="#edf4f7" />
        </g>
      ) : (
        <g>
          <text x="600" y="102" className="zoneTitle">
            垂直交通 · 通往到达层与出发层
          </text>
          <path d="M93 424H1107" stroke="#e3efee" strokeWidth="44" />
          <text x="600" y="547" className="zoneTitle">
            交通换乘通道
          </text>
          {n(9).map((i) => (
            <g key={i}>
              <use href="#seats" x={143 + i * 104} y={238} />
              <use href="#seats" x={143 + i * 104} y={255} />
              <use href="#tree" x={130 + i * 104} y={252} />
            </g>
          ))}
          {[116, 305, 492, 702, 891, 1080].map((x) => (
            <g key={x}>
              <rect x={x - 63} y={586} rx="8" width="126" height="103" fill="#e5eef5" />
              <path
                d={"M" + x + " 659v31"}
                stroke="#84adbd"
                strokeWidth="50"
                strokeDasharray="3 3"
              />
            </g>
          ))}
        </g>
      )}
      <path d="M124 724H1055" stroke="#8fa9b4" strokeWidth="28" strokeLinecap="round" />
      <path d="M124 724H1055" stroke="white" strokeWidth="2" strokeDasharray="24 14" />
    </g>
  );
}
function Airside({ t }: { t: T }) {
  return (
    <g>
      {gateColumns.map((x, i) => (
        <g key={x}>
          <path
            d={"M" + (x - 90) + " 673V91Q" + x + " -8 " + (x + 90) + " 91V673Z"}
            fill="#fff"
            stroke="#c2d5dc"
            strokeWidth="3"
          />
          <use href="#aircraft" transform={"translate(" + x + " 25) rotate(180) scale(.77)"} />
        </g>
      ))}
      {[25, 605].map((x, i) => (
        <g key={x}>
          <rect
            x={x}
            y="273"
            width="570"
            height="470"
            rx="22"
            fill="url(#tiles)"
            stroke="#bdced9"
            strokeWidth="2"
          />
          <text x={x + 285} y={720} className="zoneTitle">
            {i ? "国际候机区" : "国内候机区"}
          </text>
        </g>
      ))}
      {gateColumns.map((x, i) => (
        <g key={x}>
          <path d={"M" + x + " 76V681"} stroke="#e2edef" strokeWidth="23" />
          {[112, 129, 178, 251, 383, 520, 622, 643].map((y, j) => (
            <g key={j}>
              <use href="#seats" x={x - 80} y={y} />
              <use href="#seats" x={x + 26} y={y} />
            </g>
          ))}
          <use href="#tree" x={x + 78} y={386} />
          <use href="#tree" x={x - 78} y={520} />
        </g>
      ))}
      {[1, 2, 4, 5].map((i) => {
        const x = gateColumns[i - 1],
          z = corridorY(t, i - 1),
          dx = gateColumns[i] - x,
          dy = corridorY(t, i) - z,
          l = Math.hypot(dx, dy);
        return (
          <g
            key={i}
            transform={
              "translate(" + x + " " + z + ") rotate(" + (Math.atan2(dy, dx) * 180) / Math.PI + ")"
            }
          >
            <rect
              x="11"
              y="-12"
              width={l - 22}
              height="24"
              rx="8"
              fill="#c1e4dd"
              stroke="#5ca99e"
            />
            <rect x="18" y="-6" width={l - 36} height="12" fill="url(#tread)" />
            <path d={"M0 24H" + l} stroke="#d7e6e8" strokeWidth="14" />
          </g>
        );
      })}
    </g>
  );
}
const campusCaptions: Record<string, string> = {
  T2stop: "T2 接驳站",
  T3stop: "T3 接驳站",
  T2coach: "机场大巴",
  T3coach: "机场大巴",
  T2taxi: "出租车",
  T3taxi: "出租车",
  T2parking: "P  停车场",
  T3parking: "P  停车场",
  T2drop: "送机落客",
  T3drop: "送机落客",
  T2ride: "网约车",
  T3ride: "网约车",
  metro: "地铁 · 机场北",
  east: "城际 · 白云机场东",
  north: "城际 · 白云机场北",
};
function Marker({
  p,
  o,
  select,
  important,
  highlight,
}: {
  p: Place;
  o: Options;
  select: () => void;
  important: boolean;
  highlight: boolean;
}) {
  const [x, y] = p.xy,
    Icon = icons[p.k],
    big = p.s === "CAN" && p.k === "terminal",
    cap = campusCaptions[p.id] || p.name;
  const closed = o.closed.some(
    (k) =>
      p.id === k ||
      p.id.startsWith(k + "-") ||
      (p.k === "belt" && k === "belts") ||
      (p.k === "shuttle" && k === "bus"),
  );
  const role = closed
    ? "停"
    : p.id === o.from
      ? "起"
      : p.id === o.to
        ? "终"
        : p.id === o.via
          ? "经"
          : "";
  const c = closed
    ? "#b54742"
    : role === "起"
      ? "#08755d"
      : role === "终"
        ? "#d46630"
        : highlight
          ? "#1953b4"
          : colors[p.k] || dark;
  const brief = ["gate", "counter", "lift", "escalator", "security", "border", "belt"].includes(
    p.k,
  );
  const txt =
    p.k === "gate"
      ? p.name.slice(3, 6)
      : p.k === "counter"
        ? p.bank!
        : p.k === "border"
          ? p.name
          : p.k === "belt"
            ? p.name
            : p.k === "security"
              ? p.name.replace(/国内|国际/, "")
              : p.k === "lift" || p.k === "escalator"
                ? p.name.slice(2)
                : cap.replace("西区", "").replace("东区", "");
  const fs = p.s === "CAN" ? 17 : p.k === "counter" ? 20 : p.k === "gate" ? 16 : brief ? 15 : 16;
  const icon = !["gate", "counter"].includes(p.k);
  const w = big
    ? 180
    : Math.max(
        p.k === "counter" ? 40 : 69,
        [...txt].reduce((a, ch) => a + (/[ -~]/.test(ch) ? 0.56 : 1), 0) * fs + (icon ? 41 : 22),
      );
  const h = big ? 48 : brief ? 32 : p.s === "CAN" ? 37 : 35;
  const filled =
    !!role ||
    big ||
    p.k === "gate" ||
    p.k === "counter" ||
    p.k === "security" ||
    highlight ||
    p.k === "shuttle";
  const color = filled ? "white" : c;
  const fill = big
    ? dark
    : filled
      ? p.k === "counter" && !highlight
        ? p.intl
          ? "#765aae"
          : "#37669a"
        : c
      : "white";
  return (
    <g
      transform={"translate(" + x + " " + y + ")"}
      className="mark"
      data-id={p.id}
      onClick={(e) => {
        e.stopPropagation();
        select();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={p.name + " · " + sceneName(p.s)}
    >
      <title>
        {p.name} · {p.note}
      </title>
      <rect
        className="pinShade"
        x={-w / 2 - 1}
        y={-h / 2 + 3}
        width={w + 2}
        height={h + 1}
        rx={big ? 15 : 9}
        fill="#173750"
        opacity=".13"
      />
      <rect
        className="pinBody"
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={big ? 14 : 9}
        fill={fill}
        stroke={filled ? "white" : important ? c : "#c6d7dc"}
        strokeWidth={important ? 3 : 1.6}
      />
      {big ? (
        <>
          <text x="-56" y="9" fill="#8af0d9" fontSize="25" fontWeight="800">
            {p.id.slice(0, 2)}
          </text>
          <text x="15" y="7" fill="white" fontWeight="650" fontSize="19">
            航站楼
          </text>
          <path d="M64 -6l6 6-6 6" stroke="#fff" strokeWidth="3" fill="none" />
        </>
      ) : (
        <>
          {icon && <Icon x={-w / 2 + 9} y="-10" size={20} color={color} />}
          <text
            x={icon ? 11 : 0}
            y={fs * 0.345}
            fill={filled ? color : dark}
            fontWeight="650"
            fontSize={fs}
          >
            {txt}
          </text>
        </>
      )}
      {role && (
        <g transform={"translate(" + (-w / 2 + 1) + " " + (-h / 2 - 4) + ")"}>
          <circle r="13" fill={c} stroke="white" strokeWidth="2" />
          <text fill="#fff" fontSize="14" y="5" fontWeight="700">
            {role}
          </text>
        </g>
      )}
    </g>
  );
}
function Machinery({ s }: { s: Scene }) {
  return (
    <g>
      {places
        .filter((p) => p.s === s && ["lift", "escalator"].includes(p.k))
        .map((p) => (
          <g key={p.id} transform={"translate(" + p.xy[0] + " " + (p.xy[1] - 34) + ")"}>
            {p.k === "lift" ? (
              <>
                <rect
                  x="-34"
                  y="-15"
                  width="68"
                  height="28"
                  rx="5"
                  fill="#b9dedb"
                  stroke="#589790"
                />
                {[-18, 0, 18].map((i) => (
                  <g key={i}>
                    <rect
                      x={i - 7}
                      y="-11"
                      width="14"
                      height="20"
                      fill="#effbf9"
                      stroke="#80aaa6"
                    />
                    <path d={"M" + i + " -11V9"} stroke="#609d98" />
                  </g>
                ))}
              </>
            ) : (
              <>
                <rect
                  x="-32"
                  y="-14"
                  width="64"
                  height="25"
                  rx="6"
                  fill="#dce9f6"
                  stroke="#89a8c8"
                />
                {n(10).map((i) => (
                  <path
                    key={i}
                    d={"M" + (i * 5 - 23) + " -11V8"}
                    stroke="#8caccc"
                    strokeWidth="2.5"
                  />
                ))}
                <path d="M-15 -1h30l-5 -4m5 4-5 4" stroke="#32517e" strokeWidth="2" fill="none" />
              </>
            )}
          </g>
        ))}
    </g>
  );
}
function Backdrop({ s }: { s: Scene }) {
  const t = terminalOf(s)!;
  return (
    <g pointerEvents="none">
      {s === "CAN" ? (
        <AirportGround />
      ) : s.endsWith("-hall") ? (
        <Hall t={t} />
      ) : s.endsWith("-air") ? (
        <Airside t={t} />
      ) : (
        <Hub t={t} arr={s.endsWith("-arr")} />
      )}
      <Machinery s={s} />
    </g>
  );
}
export function AtlasMap({
  s,
  o,
  trip,
  selected,
  onPick,
  onClosed,
  focus,
  filter,
  setFilter,
}: {
  s: Scene;
  o: Options;
  trip: Trip;
  selected?: Place;
  onPick: (p: Place) => void;
  onClosed: () => void;
  focus?: { id: string; step?: number };
  filter: string;
  setFilter: (s: string) => void;
}) {
  const [cam, move] = useState({ x: 600, y: 400, z: 1 }),
    [show, setShow] = useState(false);
  const [foot, terrain] = useState(true);
  const host = useRef<SVGSVGElement>(null);
  const pinch = useRef<{ start: number; z: number }>();
  const drag = useRef<{ x: number; y: number; cx: number; cy: number }>();
  const map = useMemo(() => <Backdrop s={s} />, [s]);
  const reset = () => move({ x: 600, y: 400, z: 1 });
  useLayoutEffect(() => {
    reset();
    setShow(false);
  }, [s]);
  useLayoutEffect(() => {
    if (focus && node[focus.id]?.s === s) {
      const [x, y] = node[focus.id].xy;
      move({ x, y, z: s === "CAN" ? 1.32 : 1.47 });
    }
  }, [focus]);
  function zoom(factor: number, x = cam.x, y = cam.y) {
    const z = Math.max(1, Math.min(4, cam.z * factor));
    if (z === 1) return reset();
    move({ x: x - ((x - cam.x) * cam.z) / z, y: y - ((y - cam.y) * cam.z) / z, z });
  }
  function pan(e: PointerEvent<SVGSVGElement>) {
    if (pinch.current || !drag.current || !e.buttons) return;
    const d = drag.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const scale = Math.min(rect.width / 1200, rect.height / 800) * cam.z;
    const clamp = (v: number, m: number) => Math.min(m, Math.max(0, v));
    move({
      x: clamp(d.cx - (e.clientX - d.x) / scale, 1200),
      y: clamp(d.cy - (e.clientY - d.y) / scale, 800),
      z: cam.z,
    });
  }
  const path = trip.edges.filter((e) => node[e.a].s === s && node[e.b].s === s);
  const activeStep = focus?.step != null ? trip.steps[focus.step] : undefined;
  const onRoute = new Set(trip.edges.flatMap((e) => [e.a, e.b]));
  const order = (p: Place) =>
    p.id === selected?.id ? 8 : [o.from, o.to].includes(p.id) ? 6 : onRoute.has(p.id) ? 4 : 0;
  const visible = places
    .filter(
      (p) => p.s === s && p.k !== "path" && (order(p) || !filter || groups[filter]?.includes(p.k)),
    )
    .sort((a, b) => order(a) - order(b));
  return (
    <div className={"canvasArea " + (s === "CAN" ? "campus" : "")}>
      <svg
        className="drawing"
        ref={host}
        viewBox={[cam.x - 600 / cam.z, cam.y - 400 / cam.z, 1200 / cam.z, 800 / cam.z].join(" ")}
        aria-label={sceneName(s) + " 示意图"}
        onPointerDown={(e) => {
          if ((e.target as Element).closest("[role=button]")) return;
          drag.current = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerUp={() => (drag.current = undefined)}
        onPointerCancel={() => (drag.current = undefined)}
        onPointerMove={pan}
        onTouchStart={(e) => {
          if (e.touches.length === 2) {
            const [a, b] = Array.from(e.touches);
            pinch.current = {
              start: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
              z: cam.z,
            };
            drag.current = undefined;
          }
        }}
        onTouchMove={(e) => {
          if (e.touches.length === 2 && pinch.current) {
            const [a, b] = Array.from(e.touches);
            zoom(
              ((pinch.current.z / cam.z) *
                Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)) /
                pinch.current.start,
            );
          }
        }}
        onTouchEnd={() => (pinch.current = undefined)}
        onWheel={(e) => {
          const m = host.current?.getScreenCTM();
          if (!m) return;
          const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
          zoom(e.deltaY > 0 ? 0.84 : 1.2, p.x, p.y);
        }}
      >
        <Defs />
        {map}
        {s === "CAN" && (
          <g
            className="mark"
            transform="translate(374 451)"
            role="button"
            aria-label="T1 已停用"
            onClick={onClosed}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter") onClosed();
            }}
          >
            <rect
              x="-84"
              y="-23"
              width="168"
              height="46"
              rx="14"
              fill="#748691"
              stroke="white"
              strokeWidth="2"
            />
            <text fill="white" y="7" fontWeight="700" fontSize="19">
              T1　暂停运营
            </text>
          </g>
        )}
        {foot && (
          <g pointerEvents="none" strokeLinejoin="round" strokeLinecap="round" fill="none">
            {path.map((e, i) => (
              <g key={i}>
                <polyline points={pts(e.line)} stroke="white" strokeWidth="13" />
                <polyline
                  points={pts(e.line)}
                  stroke={activeStep?.edges.includes(e) ? "#0948d1" : "#2266e6"}
                  strokeWidth={activeStep?.edges.includes(e) ? 11 : 8}
                />
                <polyline
                  className="march"
                  points={pts(e.line)}
                  stroke="#badeff"
                  strokeDasharray="2 18"
                  strokeWidth="3.5"
                />
              </g>
            ))}
          </g>
        )}
        {activeStep?.s === s && (
          <circle
            cx={node[activeStep.point].xy[0]}
            cy={node[activeStep.point].xy[1]}
            r={34}
            fill="#1b70f52b"
            stroke="#2266e6"
            strokeWidth="2"
          />
        )}
        {visible.map((p) => (
          <Marker
            key={p.id}
            p={p}
            o={o}
            important={order(p) > 0}
            highlight={selected?.id === p.id || activeStep?.point === p.id}
            select={() => onPick(p)}
          />
        ))}
      </svg>
      <div className="maptools">
        <button
          title="筛选地图图层"
          className={filter || show ? "tinted" : ""}
          onClick={() => setShow(!show)}
        >
          <Layers />
        </button>
        <button title="放大" onClick={() => zoom(1.32)}>
          <Plus />
        </button>
        <button title="缩小" onClick={() => zoom(0.76)}>
          <Minus />
        </button>
        <button title="恢复全图" onClick={reset}>
          <Scan />
        </button>
      </div>
      {show && (
        <div className="layerBox">
          <strong>地图标记</strong>
          {["", ...Object.keys(groups)].map((k) => (
            <button
              className={k === filter ? "tinted" : ""}
              key={k}
              onClick={() => {
                setFilter(k);
                setShow(false);
              }}
            >
              {k || "全部标记"}
              {filter === k && <Check />}
            </button>
          ))}
          <label>
            <input type="checkbox" checked={foot} onChange={() => terrain(!foot)} />
            显示路线
          </label>
        </div>
      )}
      {filter && (
        <button className="layerTag" onClick={() => setFilter("")}>
          {filter} ×
        </button>
      )}
    </div>
  );
}
