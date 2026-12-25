const cloud =
  "M-41 -9C-69 -12 -66 -50 -45 -54C-43 -77 -25 -85 -11 -80C7 -119 49 -104 49 -69C75 -70 78 -29 55 -24Z";
const shield =
  "M0 -105Q24 -93 47 -96L46 -60Q43 -25 0 -3Q-43 -25 -46 -60L-47 -96Q-24 -93 0 -105Z";

function Cabinet() {
  return (
    <g>
      <path
        d="M-36 -98L0 -117L36 -98V-16L0 3L-36 -16Z"
        fill="url(#steel)"
        stroke="#a3b5ca"
      />
      <path d="M-36 -98L0 -79L36 -98L0 -117Z" fill="#718095" />
      <g transform="matrix(1 -.53 0 1 0 -79)">
        <rect width="36" height="82" fill="#121820" stroke="#8591a0" />
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={`translate(3 ${4 + i * 9.5})`}>
            <rect width="30" height="8" fill="#283545" />
            <rect x="2" y="1" width="16" height="6" fill="url(#vents)" />
            <path
              d="M20 4h4"
              stroke="var(--online)"
              strokeWidth="2"
              className={i % 2 ? "signal" : ""}
            />
            <circle cx="27" cy="4" r="1" fill="var(--online)" />
          </g>
        ))}
      </g>
      <path d="M-32 -38l26 14v10l-26 -14Z" fill="url(#vents)" />
    </g>
  );
}

export function Stations() {
  return (
    <>
      <linearGradient id="alloy" x2=".8" y2="1">
        <stop stopColor="#f1f8ff" />
        <stop offset=".5" stopColor="#9db0c8" />
        <stop offset="1" stopColor="#475775" />
      </linearGradient>
      <linearGradient id="sky" x2=".62" y2="1">
        <stop stopColor="#b5ebff" />
        <stop offset=".45" stopColor="#469fff" />
        <stop offset="1" stopColor="#1959db" />
      </linearGradient>
      <linearGradient id="storage" x2=".7" y2="1">
        <stop stopColor="#f0eaff" />
        <stop offset="1" stopColor="#9271ed" />
      </linearGradient>
      <linearGradient id="enamel" x2="1" y2=".9">
        <stop stopColor="#86ffe6" />
        <stop offset=".48" stopColor="#13ddae" />
        <stop offset="1" stopColor="#018474" />
      </linearGradient>
      <g id="plinth">
        <ellipse
          rx="92"
          ry="41"
          cy="20"
          fill="#204b78"
          opacity=".18"
          filter="url(#halo)"
        />
        <path d="M-95 0v12L0 63L95 12V0" fill="#c3daed" stroke="#95b9dc" />
        <path
          d="M-95 7L0 58L95 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M-95 0L0 -51L95 0L0 51Z" fill="#faffff" stroke="#a6c9e5" />
        <path d="M-84 0L0 -45L84 0L0 45Z" fill="#e1effb" stroke="#c0d6ea" />
        <ellipse
          rx="76"
          ry="37"
          fill="currentColor"
          filter="url(#halo)"
          opacity=".22"
        />
      </g>
      <g id="hybrid-cloud">
        <g className="deck">
          <path
            d={cloud}
            transform="translate(-9 -5)"
            fill="url(#steel)"
            stroke="#ccd5e2"
          />
          <path d={cloud} fill="url(#sky)" stroke="#e1efff" strokeWidth="2" />
          <path
            d="M-20 -43L-5 -61L10 -48M-5 -60V-30M15 -46V-67M5 -56L15 -45L26 -58"
            fill="none"
            stroke="#effaff"
            strokeWidth="5"
          />
        </g>
        {[-26, 0, 26].map((x) => (
          <path
            key={x}
            d={`M${x} -16v26`}
            stroke="currentColor"
            className="anim-flow"
            strokeWidth="3"
          />
        ))}
      </g>
      <g id="data-center">
        <g transform="translate(-23 0) scale(.89)">
          <Cabinet />
        </g>
        <g transform="translate(23 19) scale(.89)">
          <Cabinet />
        </g>
      </g>
      <g id="zero-trust" transform="skewY(10)">
        <path
          d={shield}
          transform="translate(10 -4)"
          fill="url(#alloy)"
          stroke="#c7d7ee"
        />
        <path d={shield} fill="url(#steel)" stroke="#c0ccde" strokeWidth="2" />
        <path
          d={shield}
          transform="translate(0 -9) scale(.83)"
          fill="url(#enamel)"
          stroke="#89fff0"
          strokeWidth="2"
        />
        <path
          d="M0 -94V-13Q36 -33 38 -63L39 -88Q20 -85 0 -94"
          fill="#004e60"
          opacity=".3"
        />
        <path
          d="M-20 -56L-5 -41L22 -72"
          stroke="#fff"
          strokeWidth="7"
          fill="none"
        />
      </g>
      <g id="backup-recovery">
        {[0, -27, -54].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path
              d="M-51 -25V-4A51 21 0 0 0 51 -4V-25Z"
              fill="url(#chassis)"
              stroke="#91a0b1"
            />
            <ellipse
              cy="-25"
              rx="51"
              ry="21"
              fill="url(#storage)"
              stroke="#d8cbff"
            />
            <path
              d="M-50 -7A51 21 0 0 0 50 -7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="28"
              cy="-1"
              r="2"
              fill="var(--online)"
              className="signal"
            />
          </g>
        ))}
        <g
          transform="translate(0 -79) scale(1 .45)"
          stroke="#43318a"
          strokeWidth="5"
          fill="none"
        >
          <path d="M-22 -4A23 23 0 1 1 -19 12M-34 -14L-22 -3L-11 -16" />
        </g>
      </g>
      <g id="core-networking">
        <path
          d="M-57 -29v-57M57 -29v-57"
          stroke="#9daec0"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <use
          href="#server"
          transform="translate(-.5 -103) scale(.405) translate(-350 0)"
        />
        <g
          stroke="currentColor"
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          className="deck deck-1"
        >
          <path d="M-41 -92Q0 -125 41 -92" className="signal" />
          <path d="M-27 -77Q0 -99 27 -77M-12 -62Q0 -72 12 -62" />
          <circle cy="-49" r="2" stroke="currentColor" />
        </g>
      </g>
      <g id="automation-aiops">
        <path d="M-30 7L0 -9L30 7L0 23Z" fill="url(#alloy)" />
        <path d="M-7 -33V7L7 13V-26" fill="#79889c" />
        <g transform="matrix(1 .37 0 1 -57 -125)">
          <rect
            x="6"
            y="-3"
            width="114"
            height="79"
            rx="4"
            fill="url(#alloy)"
          />
          <rect
            width="114"
            height="79"
            rx="4"
            fill="#0a101b"
            stroke="#a2b5ce"
            strokeWidth="2"
          />
          <path
            d="M10 13h42M10 21h24M10 65h92"
            stroke="#6684a3"
            strokeWidth="3"
          />
          <path
            d="M10 48H29L35 36L46 57L56 22L68 50L77 38L81 48H104"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            pathLength="1"
            className="anim-draw"
          />
          <circle
            cx="101"
            cy="10"
            r="3"
            fill="var(--online)"
            className="signal"
          />
        </g>
      </g>
    </>
  );
}
