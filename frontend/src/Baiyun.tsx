import React from "react";
import { Plane } from "lucide-react";

// Original schematic drawing. Positions align with backend/baiyun.py, in local SVG units.
const outlines: Record<string, string> = {
  B1: "M110 111H1010Q1040 111 1040 141V378H957L875 450H1020V571H100V450H245L163 378H80V141Q80 111 110 111Z",
  "1F": "M60 93H1060V419H955L918 476H202L165 419H60Z",
  "2F": "M24 91H447L501 148H619L673 91H1096V471H696V560Q696 591 660 591H460Q424 591 424 560V471H24Z",
  "3F": "M353 30H767L827 90H1073V533H47V90H293Z",
};
function Seats({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={(i % 6) * 10}
          y={Math.floor(i / 6) * 11}
          width="8"
          height="9"
          rx="2"
          fill="#bdcfea"
          stroke="#94afd1"
          strokeWidth=".6"
        />
      ))}
    </g>
  );
}
function Label({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={17}
      fill="#718ba8"
      fontWeight={700}
      letterSpacing={1}
      textAnchor="middle"
    >
      {children}
    </text>
  );
}
export const Baiyun = React.memo(function Baiyun({ floor }: { floor: string }) {
  return (
    <g pointerEvents="none">
      <defs>
        <pattern id="floor-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="#fbfdff" />
          <path d="M0 24V0H24" stroke="#e6edf8" strokeWidth=".9" fill="none" />
        </pattern>
        <pattern id="road" width="100" height="44" patternUnits="userSpaceOnUse">
          <rect width="100" height="44" fill="#c5d6e9" />
          <path d="M0 21H54" stroke="white" strokeWidth="3" />
        </pattern>
      </defs>
      <rect x="-1000" y="-1000" width="3120" height="2700" fill="#e7eff8" />
      {floor === "2F" &&
        [90, 230, 370, 750, 890, 1030].map((x) => (
          <g key={x}>
            {[0, 1].map((row) => (
              <g key={row} transform={`translate(${x} ${row ? 527 : 38}) rotate(${row ? 180 : 0})`}>
                <path
                  d="M-52 -49V24L-33 43H33L52 24V-49"
                  fill="none"
                  stroke="#d7b76b"
                  strokeWidth="2"
                  strokeDasharray="7 5"
                />
                <rect
                  x="-9"
                  y="23"
                  width="18"
                  height="48"
                  fill="white"
                  stroke="#a4bcd8"
                  strokeWidth="3"
                />
                <Plane
                  size={78}
                  x="-39"
                  y="-39"
                  transform="rotate(135)"
                  fill="#fff"
                  stroke="#a0bad6"
                  strokeWidth={0.65}
                />
              </g>
            ))}
          </g>
        ))}
      <path d={outlines[floor]} transform="translate(0 8)" fill="#cbd9eb" />
      <path
        d={outlines[floor]}
        fill="url(#floor-grid)"
        stroke="#96b4d6"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {floor === "2F" && (
        <>
          <rect
            x="426"
            y="515"
            width="268"
            height="75"
            rx="18"
            fill="#fff"
            stroke="#99b5d3"
            strokeWidth="3"
          />
          {[90, 230, 370, 750, 890, 1030].map((x) => (
            <g key={x}>
              <Seats x={x - 29} y={163} />
              <Seats x={x - 29} y={383} />
              <rect x={x - 62} y="246" width="124" height="6" rx="3" fill="#dae6f4" />
              <rect x={x - 62} y="310" width="124" height="6" rx="3" fill="#dae6f4" />
            </g>
          ))}
          <Label x={319} y={594}>
            B 区 · 国内
          </Label>
          <Label x={801} y={594}>
            A 区 · 国际
          </Label>
          <Label x={560} y={112}>
            T2 · 候机指廊
          </Label>
          <Label x={560} y={583}>
            来自 3F
          </Label>
        </>
      )}
      {floor === "3F" && (
        <>
          <rect x="-100" y="551" width="1320" height="77" fill="url(#road)" />
          <path d="M51 217H1070" stroke="#bed7e3" strokeWidth="5" strokeDasharray="15 5" />
          <Label x={560} y={48}>
            前往 2F
          </Label>
          <Label x={560} y={595}>
            出发车道
          </Label>
          {[245, 303, 782, 840].map((x) => (
            <g key={x}>
              <rect x={x} y="300" width="35" height="143" fill="#d5e4f7" stroke="#afc9e4" rx="7" />
              {[0, 1, 2, 3, 4, 5].map((j) => (
                <rect
                  key={j}
                  x={x + 6}
                  y={310 + j * 22}
                  width={23}
                  height={13}
                  rx={3}
                  fill="white"
                />
              ))}
            </g>
          ))}
          <Label x={140} y={158}>
            安检区
          </Label>
          <Label x={954} y={158}>
            安检区
          </Label>
          <Label x={480} y={431}>
            值机大厅
          </Label>
        </>
      )}
      {floor === "1F" && (
        <>
          <rect x="-100" y="500" width="1320" height="100" fill="url(#road)" />
          {[132, 198, 354, 420, 642, 708, 864, 930].map((x) => (
            <Seats key={x} x={x} y={405} />
          ))}
          <Label x={560} y={143}>
            行李提取 · 到达
          </Label>
          {[168, 735].map((x) => (
            <rect
              key={x}
              x={x}
              y="126"
              width="215"
              height="84"
              rx="40"
              stroke="#c0d6e7"
              strokeWidth="12"
              fill="none"
            />
          ))}
        </>
      )}
      {floor === "B1" && (
        <>
          <rect
            x="119"
            y="471"
            width="882"
            height="82"
            rx="15"
            fill="#ddecff"
            stroke="#aec8e5"
            strokeWidth="3"
          />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <rect key={i} x={148 + i * 84} y="488" width="65" height="30" fill="#88a9d3" rx="5" />
          ))}
          <rect x="125" y="534" width="867" height="6" fill="#ef9239" />
          <Label x={700} y={416}>
            地铁 3 号线 · 机场北
          </Label>
          <Label x={560} y={131}>
            航站楼换乘通道
          </Label>
          <path
            d="M151 268H363M756 268H957"
            stroke="#bed2ee"
            strokeWidth="5"
            strokeDasharray="15 8"
          />
        </>
      )}
    </g>
  );
});
