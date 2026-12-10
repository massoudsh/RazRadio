export function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg viewBox="0 0 540 485" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rr-radio" x1="99" y1="133" x2="433" y2="402" gradientUnits="userSpaceOnUse">
            <stop stopColor="#b9a2ff" />
            <stop offset=".55" stopColor="#8d71d7" />
            <stop offset="1" stopColor="#544083" />
          </linearGradient>
          <linearGradient id="rr-glass" x1="119" y1="175" x2="328" y2="340" gradientUnits="userSpaceOnUse">
            <stop stopColor="#24203d" />
            <stop offset="1" stopColor="#120f24" />
          </linearGradient>
          <radialGradient id="rr-halo">
            <stop stopColor="#a481ff" stopOpacity=".40" />
            <stop offset="1" stopColor="#7c56ce" stopOpacity="0" />
          </radialGradient>
          <pattern id="rr-screen-grid" width="19" height="19" patternUnits="userSpaceOnUse">
            <path d="M19 0H0V19" stroke="#b3a5e1" strokeOpacity=".18" />
          </pattern>
          <pattern id="rr-dots" width="11" height="11" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="2" fill="#28213d" fillOpacity=".62" />
          </pattern>
        </defs>
        <ellipse cx="264" cy="242" rx="264" ry="220" fill="url(#rr-halo)" />
        <g stroke="#c6afff" strokeOpacity=".28">
          <circle cx="268" cy="241" r="212" strokeDasharray="2 7" />
          <circle cx="268" cy="241" r="187" />
          <circle cx="268" cy="241" r="160" />
          <path d="M55 242h427M268 29v424" strokeDasharray="3 7" />
        </g>
        <path
          d="M86 147h22m-11-11v22m330 231h22m-11-11v22M425 80h14m-7-7v14"
          stroke="#d5fa68"
          strokeOpacity=".9"
        />
        <g transform="rotate(-10 266 260)">
          <path d="M123 160 204 79l99-25" stroke="#c8b7ef" strokeWidth="4" strokeLinecap="round" />
          <circle cx="305" cy="54" r="5" fill="#d5fa68" />
          <rect
            x="99"
            y="160"
            width="369"
            height="222"
            rx="29"
            fill="#080713"
            opacity=".55"
            transform="translate(0 13)"
          />
          <rect
            x="86"
            y="149"
            width="369"
            height="222"
            rx="29"
            fill="url(#rr-radio)"
            stroke="#d8caff"
            strokeWidth="1.5"
          />
          <rect x="101" y="165" width="339" height="189" rx="20" stroke="#2d234c" strokeOpacity=".75" />
          <rect
            x="113"
            y="178"
            width="212"
            height="161"
            rx="15"
            fill="url(#rr-glass)"
            stroke="#d6c6ff"
            strokeOpacity=".55"
          />
          <rect x="123" y="187" width="192" height="141" rx="8" fill="url(#rr-screen-grid)" />
          <path d="M129 260h181m-91-69v132" stroke="#c9bcff" strokeOpacity=".30" strokeDasharray="2 5" />
          <path
            d="M129 260h37l8-10 7 19 9-28 9 40 12-70 11 95 11-71 10 40 9-26 8 15 7-4h39"
            stroke="#d5fa68"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="382" cy="220" r="30" fill="#30254b" stroke="#d9c9ff" strokeWidth="1.5" />
          <circle cx="382" cy="220" r="22" fill="#8f78bf" stroke="#140e26" strokeWidth="2" />
          <path d="M382 219l10-13" stroke="#e9defe" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="346" y="268" width="70" height="64" rx="10" fill="url(#rr-dots)" />
          <circle cx="415" cy="186" r="3.5" fill="#d5fa68" />
        </g>
        <circle cx="75" cy="305" r="4" fill="#d5fa68" />
        <circle cx="457" cy="170" r="3" fill="#d5fa68" />
        <circle cx="175" cy="421" r="3" fill="#bba2ff" />
        <text
          x="56"
          y="446"
          fill="#c0aee8"
          fontFamily="monospace"
          fontSize="11"
          letterSpacing="3"
        >
          FIG. 01 / THE FIRST SIGNAL
        </text>
      </svg>
    </div>
  );
}
