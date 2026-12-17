import React from "react";
import { MapPin, PlaneTakeoff } from "lucide-react";

/** An original departure poster. Keep the skyline, runway and aircraft scalable. */
export function TerminalScene() {
  return (
    <aside
      className="terminal-poster"
      aria-label="GateMate, Yungang International"
    >
      <div className="poster-brand">
        <span>
          <PlaneTakeoff strokeWidth={2.4} />
        </span>{" "}
        GateMate
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 760 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="day" x2="0%" y2="100%">
            <stop stopColor="#76b4d8" />
            <stop offset=".48" stopColor="#cbe1e6" />
            <stop offset=".72" stopColor="#ffe4bd" />
            <stop offset="1" stopColor="#efaf79" />
          </linearGradient>
          <linearGradient id="sun" x2="0%" y2="100%">
            <stop stopColor="#fff6d4" />
            <stop offset="1" stopColor="#ffe1a4" />
          </linearGradient>
          <linearGradient id="hull" x2="0%" y2="100%">
            <stop stopColor="#fff" />
            <stop offset=".47" stopColor="#fff9ee" />
            <stop offset=".55" stopColor="#d0dee5" />
            <stop offset="1" stopColor="#7498b0" />
          </linearGradient>
          <linearGradient id="wing" x2="100%" y2="30%">
            <stop stopColor="#f4faf9" />
            <stop offset="1" stopColor="#6c94ae" />
          </linearGradient>
          <linearGradient id="tail" x2="100%" y2="0%">
            <stop stopColor="#184476" />
            <stop offset="1" stopColor="#297fc0" />
          </linearGradient>
          <linearGradient id="runway" x2="0%" y2="100%">
            <stop stopColor="#31516c" />
            <stop offset="1" stopColor="#112d49" />
          </linearGradient>
          <pattern
            id="windows"
            width="15"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <rect fill="#588398" width="14" height="32" />
            <path stroke="#8fb1ba" d="M0 9h14m-14 13h14" />
          </pattern>
          <pattern
            id="cabin"
            width="8"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <rect width="3.4" height="4.4" rx="1.4" fill="#284d68" />
          </pattern>
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".72"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <g id="engine">
            <path d="M0 4Q2 0 49 0V31Q2 28 0 24Z" fill="url(#hull)" />
            <ellipse cx="50" cy="15" rx="7.6" ry="16" fill="#e3eef2" />
            <ellipse cx="51" cy="15" rx="5" ry="13" fill="#183e61" />
          </g>
          <g id="mast" stroke="#315671">
            <path d="M0 0V82" strokeWidth="2.2" />
            <path d="M-11 1H11L6 6H-6Z" fill="#28485b" />
            <path d="M-9 4H9" stroke="#fff8d8" strokeWidth="3" />
          </g>
        </defs>
        <rect width="760" height="900" fill="url(#day)" />
        <circle cx="511" cy="352" r="164" fill="url(#sun)" />
        <g fill="#fffaf0" opacity=".69">
          <path d="M0 242h321l-76-7c-30-34-61-33-84-25-40-53-108-48-161-8Z" />
          <path d="M480 254h302v-71q-41-3-58 22-42-19-74 12-30-3-51 25Z" />
          <path d="M328 465h457v-62q-60-22-93 23-55-17-91 13-91-7-114 19Z" />
          <path d="M0 495h260l-125-12q-9-9-50-8-28-17-85-9Z" />
        </g>
        <path
          d="M0 543l61-15 76 18 76-11 101 19 108-29 51-3 67-19 120 29 100-11v124H0Z"
          fill="#9db5b7"
        />
        <path
          d="M0 597l64-23 72 6 94-19 70 20 60-6 64 9 194-37 142 20v99H0Z"
          fill="#7796a6"
        />
        <g fill="#55768e">
          {Array.from({ length: 43 }, (_, i) => (
            <rect
              key={i}
              x={i * 18}
              y={618 - ((i * 31) % 41)}
              width={12 + (i % 9)}
              height={64}
            />
          ))}
        </g>
        <path d="M0 624H760V738H0Z" fill="#d8b699" />
        <path d="M0 631H760M0 657H760" stroke="#f8d5a0" strokeWidth="6" />
        <g transform="translate(422 314) rotate(-17)">
          <path d="M-143 -5L-295 -40L-286 -30L-186 8Z" fill="#7f9eb3" />
          <path d="M-2 0L-133 -99L-161 -104L-150 -88L-81 -1Z" fill="#8faabd" />
          <path d="M-81 -52L-39 -50L-16 -16L-52 -19Z" fill="#55778c" />
          <use href="#engine" transform="translate(-93 -61) scale(.89)" />
          <path
            d="M-244 -11L-281 -102L-252 -99L-180 -24L-145 -15Z"
            fill="url(#tail)"
          />
          <path d="M-265 -76L-229 -68L-209 -47L-223 -48Z" fill="#a3deeb" />
          <path
            d="M-252 -9Q-228 -17-134 -20H121Q181 -21 199 -1Q223 10 216 17Q203 29 149 29H-89Q-138 30-182 18L-247 1Z"
            fill="url(#hull)"
          />
          <path d="M-174 -7H151V0H-174Z" fill="url(#cabin)" />
          <path d="M167-10L185-8L199 1L174-2Z" fill="#234861" />
          <path d="M178-10L183-2" stroke="#fff" strokeWidth="2" />
          <path d="M-218 4Q-129 12 89 10Q-100 23-159 16Z" fill="#2b77a6" />
          <g fill="none" stroke="#6e8ea0" strokeWidth="1.3">
            <rect x="152" y="-12" width="11" height="24" rx="3" />
            <rect x="-188" y="-10" width="10" height="21" rx="3" />
          </g>
          <path d="M-178 4L-275 37L-289 28L-232 0Z" fill="#c7d8e1" />
          <path d="M-20 8L-69 66L-40 75L31 22Z" fill="#50728e" />
          <use href="#engine" transform="translate(-48 40) scale(1.14)" />
          <path
            d="M-65 5L56 9L-132 107L-171 118L-216 117L-189 107Z"
            fill="url(#wing)"
          />
          <path d="M-217 117L-230 95L-214 97L-187 110Z" fill="#246798" />
          <path
            d="M47 10L-148 103L-188 110"
            stroke="#e0ebed"
            strokeWidth="3"
            fill="none"
          />
          <path d="M-54 14L-157 96" stroke="#7c9bb1" fill="none" />
        </g>
        <g transform="translate(136 486)">
          <path d="M-16 27H16L23 187H-23Z" fill="#d8d5c7" />
          <path d="M-16 38H3L-2 187H-23Z" fill="#476881" />
          <path
            d="M0 0V-57M-19 -6V-32M23 -4V-26"
            stroke="#214564"
            strokeWidth="2"
          />
          <path d="M-43 -7H43L25 30H-25Z" fill="#143956" />
          <path d="M-37 0H37L31 12H-31Z" fill="#80afbb" />
          <path
            d="M-35 14H35M-46 -8H46M-23 34H23"
            stroke="#30576c"
            strokeWidth="5"
          />
          <rect x="-29" y="-18" width="58" height="9" fill="#45637b" />
          <circle cy="-58" r="3" fill="#fb7756" />
        </g>
        <g fill="#27475e">
          <path d="M0 650V604L228 609L303 631V654Z" />
          <path d="M0 596L216 601L308 632L171 614L0 609Z" fill="#f1e1c5" />
          <path d="M0 615H194L267 635H0Z" fill="url(#windows)" />
          <path d="M459 628H760V649H440Z" />
          <path d="M440 628Q523 613 582 612L760 603V633Z" fill="#f9e3bd" />
          <path d="M465 631H760V644H453Z" fill="url(#windows)" />
        </g>
        <use href="#mast" x="38" y="557" />
        <use href="#mast" x="292" y="578" />
        <use href="#mast" x="651" y="570" />
        <path d="M0 650H760V900H0Z" fill="url(#runway)" />
        <path d="M0 665H760M0 685H760" stroke="#a4b7c2" opacity=".6" />
        <path
          d="M0 691H760"
          stroke="#ffcd87"
          strokeWidth="3"
          strokeDasharray="4 24"
        />
        <path
          d="M320 654L-40 748M496 655L798 717"
          stroke="#8da4b5"
          strokeWidth="4"
          opacity=".6"
        />
        <path d="M400 658L295 759H328L404 658Z" fill="#ffc981" opacity=".7" />
        <rect
          width="760"
          height="900"
          filter="url(#grain)"
          opacity=".075"
          style={{ mixBlendMode: "multiply" }}
        />
      </svg>
      <div className="poster-caption">
        <span>
          <MapPin /> YGA &nbsp; / &nbsp; TERMINAL 1
        </span>
        <strong>Yungang International</strong>
      </div>
    </aside>
  );
}
