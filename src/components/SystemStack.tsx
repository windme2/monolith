"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { useSite } from "./Language";
import { routes } from "@/data/catalog";
import { Stations } from "./Stations";
function Mark() {
  return (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M-12 -25 -1 -31V-15L-7 -12V12L-1 15V31L-12 25ZM-5 -10 -1 -12V12L-5 10ZM1 -31 8 -27V-11L1 -15ZM1 15 8 11V27L1 31ZM10 -24 15 -21V21L10 24V7L1 12V-12L10 -7Z"
    />
  );
}

// Positions are relative to the network canvas, in SVG units.
const services = [
  {
    id: "hybrid-cloud",
    label: "Hybrid Cloud",
    x: 350,
    y: 125,
    path: "M700 265L590 206H502L350 125",
  },
  {
    id: "data-center",
    label: "Data Center",
    x: 126,
    y: 258,
    path: "M700 290H420L360 258H126",
  },
  {
    id: "zero-trust",
    label: "Cybersecurity",
    x: 350,
    y: 400,
    path: "M700 326H490L350 400",
  },
  {
    id: "core-networking",
    label: "Networking",
    x: 1050,
    y: 125,
    path: "M700 265L810 206H898L1050 125",
  },
  {
    id: "automation-aiops",
    label: "IT Operations",
    x: 1274,
    y: 258,
    path: "M700 290H980L1040 258H1274",
  },
  {
    id: "backup-recovery",
    label: "Backup & Recovery",
    x: 1050,
    y: 400,
    path: "M700 326H910L1050 400",
  },
];

function Circuit({ d, index }: { d: string; index: number }) {
  return (
    <g fill="none" className="circuit">
      <path d={d} stroke="#c7d9ef" strokeWidth="5" />
      <path d={d} stroke="currentColor" opacity=".52" strokeWidth="2" />
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="7"
        filter="url(#halo)"
        opacity=".2"
      />
      <path
        d={d}
        stroke="currentColor"
        pathLength="100"
        className="packet"
        style={{ animationDelay: `${-index * 0.67}s` }}
      />
    </g>
  );
}

const lid =
  "M179 185L339 100Q350 94 361 100L521 185Q532 191 521 197L361 282Q350 288 339 282L179 197Q168 191 179 185Z";
const edge =
  "M173.5 191Q174 194 179 197L339 282Q350 288 361 282L521 197Q526 194 526.5 191";
function Hardware({ selected }: { selected: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1400 500" className="hardware">
      <defs>
        <clipPath id="stack-front">
          <rect x="80" y="411" width="540" height="150" />
        </clipPath>
        <linearGradient id="chassis">
          {[
            "#53606d",
            "#1c2430",
            "#353e49",
            "#151c25",
            "#596570",
            "#10151e",
            "#080c13",
            "#202733",
            "#48515d",
          ].map((color, i) => (
            <stop
              key={color}
              offset={[0, 0.024, 0.2, 0.48, 0.5, 0.52, 0.7, 0.98, 1][i]}
              stopColor={color}
            />
          ))}
        </linearGradient>
        <linearGradient id="steel" x2=".75" y2="1">
          <stop stopColor="#84919e" />
          <stop offset=".38" stopColor="#414c5a" />
          <stop offset=".72" stopColor="#212b38" />
          <stop offset="1" stopColor="#11151e" />
        </linearGradient>
        <linearGradient id="light">
          <stop stopColor="#247aff" />
          <stop offset=".5" stopColor="#b3faff" />
          <stop offset="1" stopColor="#209bff" />
        </linearGradient>
        <radialGradient id="heat">
          <stop stopColor="#208fff" />
          <stop offset="1" stopColor="#007aff" stopOpacity="0" />
        </radialGradient>
        <filter id="halo" x="-60%" y="-80%" width="220%" height="260%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <pattern id="vents" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2.5" r="1.65" fill="#636d78" />
          <circle cx="2" cy="2" r="1.6" fill="#020409" />
        </pattern>
        <g id="server">
          <path
            d={edge + "v46q0 3-5.5 6l-160 85q-11 6-22 0l-160-85q-5.5-3-5.5-6Z"}
            fill="url(#chassis)"
            stroke="#59606b"
            strokeWidth=".7"
          />
          <path d={lid} fill="url(#steel)" stroke="#a2aebb" strokeWidth="1.1" />
          <path
            d={lid}
            transform="translate(21 11.46) scale(.94)"
            fill="none"
            stroke="#0d121a"
          />
          <path
            d={lid}
            transform="translate(21 12.4) scale(.94)"
            fill="none"
            stroke="#67707c"
          />
          <path
            d={edge}
            transform="translate(0 39)"
            stroke="#000"
            strokeWidth="5"
            fill="none"
          />
          <path
            d={edge}
            transform="translate(0 39)"
            stroke="#147fff"
            strokeWidth="9"
            fill="none"
            filter="url(#halo)"
          />
          <path
            d={edge}
            transform="translate(0 39)"
            stroke="url(#light)"
            strokeWidth="2.8"
            fill="none"
          />
          <g transform="matrix(1 .53 0 1 188 209)">
            <rect width="92" height="22" rx="2" fill="url(#vents)" />
            {[104, 113, 122, 131, 140].map((x, i) => (
              <rect
                key={x}
                x={x}
                y="8"
                width="5"
                height="7"
                rx="1"
                fill="var(--online)"
                className={i % 2 ? "signal" : ""}
                style={{ animationDelay: -i * 0.43 + "s" }}
              />
            ))}
          </g>
          <g transform="matrix(1 -.53 0 1 368 283)">
            <rect x="69" width="76" height="22" fill="url(#vents)" />
            {[0, 21, 42].map((x) => (
              <g key={x} transform={`translate(${x} 4)`}>
                <rect
                  width="16"
                  height="13"
                  rx="1"
                  fill="#03060b"
                  stroke="#535c66"
                />
                <path d="M2 2h12M2 5h12" stroke="#464f5a" />
                <path d="M2 10h3" stroke="var(--online)" strokeWidth="2" />
              </g>
            ))}
          </g>
        </g>
        <Stations />
      </defs>
      <g className="wide-map">
        {services.map(({ id, x, y, path }, index) => (
          <g key={id} data-service={id} data-active={id === selected}>
            <Circuit d={path} index={index} />
            <g transform={`translate(${x} ${y}) scale(.9)`}>
              <use href="#plinth" />
              <use className="device" href={`#${id}`} />
            </g>
          </g>
        ))}
      </g>
      <g className="compact-map">
        {services.map(({ id }, index) => {
          const x = index < 3 ? 440 : 960,
            y = (index % 3) * 265 - 15;
          return (
            <g key={id} data-service={id} data-active={id === selected}>
              <Circuit d={`M700 290L${x} ${y}`} index={index} />
              <g transform={`translate(${x} ${y})`}>
                <use href="#plinth" />
                <use className="device" href={`#${id}`} />
              </g>
            </g>
          );
        })}
      </g>
      <g className="hub">
        <g>
          <ellipse
            cx="350"
            cy="416"
            rx="265"
            ry="141"
            fill="url(#heat)"
            opacity=".46"
          />
          <g className="base-rings">
            {[1.38, 1.24, 1.1].map((scale) => (
              <path
                key={scale}
                d={lid}
                transform={`translate(350 411) scale(${scale}) translate(-350 -191)`}
                fill="none"
                stroke="#27a9ff"
                opacity={scale > 1.3 ? 0.3 : 0.75}
                strokeDasharray={scale > 1.2 ? "5 5" : undefined}
              />
            ))}
          </g>
          <path
            d={lid}
            transform="translate(0 220)"
            fill="#05070a"
            stroke="#169aff"
            strokeWidth="5"
            filter="url(#halo)"
          />
          {[2, 1, 0].map((i) => (
            <g key={i} transform={`translate(0 ${94 * i - 6})`}>
              <g className={`deck deck-${i}`}>
                <use href="#server" />
                {i > 0 ? (
                  <ellipse
                    cx="350"
                    cy="193"
                    rx="162"
                    ry="86"
                    fill="url(#heat)"
                  />
                ) : (
                  <g
                    transform="matrix(1.6 .85 -1.6 .85 348 190)"
                    color="#55dfff"
                  >
                    <g filter="url(#halo)">
                      <Mark />
                    </g>
                    <Mark />
                  </g>
                )}
              </g>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

export function SystemStack() {
  const { url, t, th } = useSite();
  const [hover, setHover] = useState("");
  const [focus, setFocus] = useState("");
  return (
    <div
      className="stack"
      role="group"
      aria-label={t("Integrated services", "บริการเชื่อมระบบ")}
    >
      <div className="stack-plane">
        <Hardware selected={hover || focus} />
        <Link
          href={url("data-center-tour")}
          className="equipment-link stack-center"
          aria-label={t("Explore the data center in 3D", "สำรวจศูนย์ข้อมูล 3D")}
        >
          <span aria-hidden>{t("Data center tour", "สำรวจศูนย์ข้อมูล 3D")}</span>
        </Link>
        {services.map(({ id, label, x, y }, i) => {
          const path = "solutions/" + id;
          const name = th ? routes[path][1] : label;
          return (
            <Link
              key={id}
              className="equipment-link"
              href={url(path)}
              aria-label={name}
              data-service={id}
              style={
                {
                  "--pin-x": x / 14 + "%",
                  "--pin-y": (y - 28) / 5 + "%",
                  "--compact-x": i < 3 ? "17.5%" : "82.5%",
                  "--compact-y": ((i % 3) * 265 + 105) / 8 + "%",
                } as CSSProperties
              }
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") setHover(id);
              }}
              onPointerLeave={() => setHover("")}
              onFocus={() => setFocus(id)}
              onBlur={() => setFocus("")}
            >
              <span aria-hidden>{name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
