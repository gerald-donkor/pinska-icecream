type IceCreamConeProps = {
  className?: string;
};

type FlavorScoopProps = {
  color: string;
  accent: string;
  className?: string;
};

export function IceCreamCone({ className }: IceCreamConeProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 520 580"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="cone" x1="170" y1="300" x2="350" y2="540" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F2B56B" />
          <stop offset="1" stopColor="#D98A45" />
        </linearGradient>
        <linearGradient id="strawberry-scoop" x1="190" y1="100" x2="330" y2="290" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF9AAF" />
          <stop offset="1" stopColor="#F76C8A" />
        </linearGradient>
        <clipPath id="cone-clip">
          <path d="M175 300H345L260 540L175 300Z" />
        </clipPath>
      </defs>

      <path d="M275 52C292 20 322 18 338 34" stroke="#2D1B16" strokeWidth="8" strokeLinecap="round" />
      <circle cx="270" cy="76" r="30" fill="#D94856" stroke="#2D1B16" strokeWidth="8" />
      <path d="M175 300H345L260 540L175 300Z" fill="url(#cone)" stroke="#2D1B16" strokeWidth="8" strokeLinejoin="round" />
      <g clipPath="url(#cone-clip)" stroke="#C77A3D" strokeWidth="7" strokeLinecap="round" opacity="0.7">
        <path d="M155 330L355 510" />
        <path d="M190 300L365 465" />
        <path d="M365 330L165 510" />
        <path d="M330 300L155 465" />
      </g>

      <circle cx="180" cy="285" r="80" fill="#6B4032" stroke="#2D1B16" strokeWidth="8" />
      <path d="M125 265C145 235 180 225 210 240" stroke="#8F5B49" strokeWidth="10" strokeLinecap="round" />
      <circle cx="340" cy="275" r="84" fill="#A8C686" stroke="#2D1B16" strokeWidth="8" />
      <path d="M285 245C315 215 355 215 385 240" stroke="#C4DDA9" strokeWidth="10" strokeLinecap="round" />

      <g strokeLinecap="round" strokeWidth="8">
        <path d="M135 300L150 292" stroke="#F6C85F" />
        <path d="M205 320L218 306" stroke="#FFF9F0" />
        <path d="310 320L325 332" stroke="#F76C8A" />
        <path d="365 290L382 282" stroke="#FFF9F0" />
        <path d="335 235L348 222" stroke="#F6C85F" />
      </g>

      <circle cx="260" cy="190" r="102" fill="url(#strawberry-scoop)" stroke="#2D1B16" strokeWidth="8" />
      <path d="M190 145C215 115 255 105 285 118" stroke="#FFB7C5" strokeWidth="12" strokeLinecap="round" />
      <circle cx="220" cy="185" r="8" fill="#2D1B16" />
      <circle cx="300" cy="185" r="8" fill="#2D1B16" />
      <path d="M225 220C245 240 275 240 295 220" stroke="#2D1B16" strokeWidth="8" strokeLinecap="round" />
      <circle cx="195" cy="215" r="13" fill="#FFB7C5" />
      <circle cx="325" cy="215" r="13" fill="#FFB7C5" />

      <g strokeLinecap="round" strokeWidth="7">
        <path d="M205 115L218 105" stroke="#F6C85F" />
        <path d="M275 95L288 105" stroke="#FFF9F0" />
        <path d="M320 135L335 128" stroke="#A8C686" />
      </g>
    </svg>
  );
}

export function FlavorScoop({ color, accent, className }: FlavorScoopProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 180 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M60 108H120L90 180L60 108Z" fill="#E8A15D" stroke="#2D1B16" strokeWidth="5" strokeLinejoin="round" />
      <path d="M67 122L113 158M113 122L67 158" stroke="#C77A3D" strokeWidth="4" strokeLinecap="round" />
      <circle cx="90" cy="70" r="54" fill={color} stroke="#2D1B16" strokeWidth="5" />
      <path d="M52 50C65 32 88 28 105 36" stroke="white" strokeOpacity="0.35" strokeWidth="7" strokeLinecap="round" />
      <g stroke={accent} strokeWidth="5" strokeLinecap="round">
        <path d="M58 72L68 66" />
        <path d="M100 42L108 52" />
        <path d="M118 78L130 72" />
      </g>
      <circle cx="82" cy="92" r="5" fill={accent} />
    </svg>
  );
}
