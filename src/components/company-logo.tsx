
'use client';

export default function CompanyLogo() {
  return (
    <div className="flex items-center justify-center p-2">
      <div className="flex items-center gap-3">
        <svg
          width="40"
          height="40"
          viewBox="0 0 52 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <circle cx="26" cy="26" r="26" fill="url(#grad1)" />
          <circle cx="26" cy="26" r="20" fill="#1C1C1C" />
          <path
            d="M18 20L26 34L34 20"
            stroke="url(#grad2)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 20L26 28L31 20"
            stroke="url(#grad3)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <radialGradient
              id="grad1"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(26 26) rotate(90) scale(26)"
            >
              <stop stopColor="#00AEEF" stopOpacity="0.8" />
              <stop offset="1" stopColor="#00AEEF" stopOpacity="0" />
            </radialGradient>
            <linearGradient
              id="grad2"
              x1="26"
              y1="20"
              x2="26"
              y2="34"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#00AEEF" />
            </linearGradient>
            <linearGradient
              id="grad3"
              x1="26"
              y1="20"
              x2="26"
              y2="28"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFFFFF" stopOpacity="0.5" />
              <stop offset="1" stopColor="#00AEEF" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>
         <span className="font-bold text-lg text-sidebar-foreground whitespace-nowrap group-data-[collapsible=icon]:hidden">VOLICRON</span>
      </div>
    </div>
  );
}
