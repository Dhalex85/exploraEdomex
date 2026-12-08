/** Decorative flight mark. The original brand asset is never replaced or modified. */
export function DroneEntrance() {
  return <span className="flight-intro" aria-hidden="true">
    <span className="flight-shutter flight-shutter-top" />
    <span className="flight-shutter flight-shutter-bottom" />
    <span className="flight-drone">
      <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#8B9299" strokeWidth="9" strokeLinecap="round">
          <path d="M105 78 53 44M135 78 187 44M105 99 53 137M135 99 187 137" />
        </g>
        <g stroke="#DCE0E2" strokeWidth="3" strokeLinecap="round">
          <path d="M105 75 53 41M135 75 187 41M105 96 53 134M135 96 187 134" />
        </g>
        {[[48, 38], [192, 38], [48, 140], [192, 140]].map(([x, y], index) =>
          <g key={index} transform={`translate(${x} ${y})`}>
            <circle r="26" stroke="#EDF0F2" strokeOpacity=".12" />
            <circle r="7" fill="#363C42" stroke="#CDD2D6" strokeWidth="1.5" />
            <g className={`flight-rotor ${index % 2 ? "is-reversed" : ""}`}>
              <path d="M-3-3C-14-11-27-7-28-2C-19 3-9 6 3 3C14 11 27 7 28 2C19-3 9-6-3-3Z" fill="#E0E5E8" fillOpacity=".75" />
            </g>
            <circle r="3" fill="#F7F8FA" />
          </g>)}
        <path d="M105 64Q120 57 135 64L142 102Q139 116 120 121Q101 116 98 102Z" fill="#DDE2E5" />
        <path d="M107 67Q120 62 133 67L136 92Q120 102 104 92Z" fill="#30383F" stroke="#A9B3BA" />
        <path d="M112 72H128M112 77H128M114 82H126" stroke="#707D87" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M109 106H131L128 118H112Z" fill="#929CA4" />
        <rect x="110" y="112" width="20" height="16" rx="5" fill="#2B3239" stroke="#C0C9CE" strokeWidth="1.5" />
        <circle cx="120" cy="120" r="5" fill="#63798B" stroke="#C5D1D9" />
        <circle cx="121" cy="119" r="1.8" fill="#F4F7F9" />
        <path d="m102 96-8 15M138 96l8 15" stroke="#B9C2C8" strokeWidth="2" strokeLinecap="round" />
        <circle cx="103" cy="71" r="2" fill="#E8B46B" />
        <circle cx="137" cy="71" r="2" fill="#E8B46B" />
      </svg>
    </span>
  </span>;
}
