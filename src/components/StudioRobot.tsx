export default function StudioRobot() {
  return (
    <svg viewBox="0 0 150 190" aria-hidden="true">
      <defs>
        <radialGradient id="shell" cx=".74" cy=".12" r=".9">
          <stop stopColor="#fff9df" />
          <stop offset=".47" stopColor="#ffce94" />
          <stop offset=".81" stopColor="#a66748" />
          <stop offset="1" stopColor="#423443" />
        </radialGradient>
        <linearGradient id="visor" x2=".25" y2="1">
          <stop stopColor="#48536b"/><stop offset=".38" stopColor="#111725"/><stop offset="1" stopColor="#09121a"/>
        </linearGradient>
        <radialGradient id="shadow">
          <stop stopColor="#241018" stopOpacity=".95"/><stop offset="1" stopColor="#451614" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="71" cy="173" rx="73" ry="16" fill="url(#shadow)"/>
      <g stroke="#462930" strokeWidth="1.8" fill="url(#shell)">
        <rect x="39" y="103" width="77" height="68" rx="32"/>
        <ellipse cx="40" cy="140" rx="12" ry="22" transform="rotate(22 40 140)"/>
        <ellipse cx="114" cy="138" rx="11" ry="21" transform="rotate(-19 114 138)"/>
        <ellipse cx="67" cy="163" rx="19" ry="17"/>
        <ellipse cx="108" cy="160" rx="17" ry="16"/>
        <path d="M79 133h9" stroke="#117a87" strokeWidth="4" strokeLinecap="round"/>
        <g className="robot-head">
          <path d="M80 40V19c0-16 24-15 24 0 16-1 18 18 4 18H55c-13 0-12-19 2-18 0-15 23-16 23 0"
            fill="none" stroke="#51ffed" strokeWidth="5" strokeLinejoin="round" className="robot-crest"/>
          <rect x="13" y="42" width="125" height="83" rx="39"/>
          <ellipse cx="18" cy="86" rx="11" ry="17" fill="#324453" stroke="#45e6da" strokeWidth="3"/>
          <rect x="38" y="55" width="96" height="60" rx="27" fill="url(#visor)" stroke="#ffdfae"/>
          <g className="robot-eyes" stroke="none" fill="#62fff3">
            <rect x="61" y="77" width="12" height="16" rx="5"/>
            <rect x="100" y="77" width="12" height="16" rx="5"/>
          </g>
        </g>
      </g>
    </svg>
  );
}
