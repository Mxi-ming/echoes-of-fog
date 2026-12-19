import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 22, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconEye = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6S2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.8" />
    <path d="M12 2.5v2M20.2 5.6l-1.4 1.4M3.8 5.6l1.4 1.4" />
  </Svg>
);

export const IconEvidence = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 3.5h9l3 3V20l-6-2.3L6 20V3.5Z" />
    <path d="M9 8h6M9 11.5h4" />
  </Svg>
);

export const IconJournal = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 4.5c2.4-.6 4.8-.2 7 1.2 2.2-1.4 4.6-1.8 7-1.2v14c-2.4-.6-4.8-.2-7 1.2-2.2-1.4-4.6-1.8-7-1.2v-14Z" />
    <path d="M12 5.7v14M8 9.2h1.5M8 12.5h1.5M14.5 9.2H16M14.5 12.5H16" />
  </Svg>
);

export const IconMap = (p: IconProps) => (
  <Svg {...p}>
    <path d="m3.5 6.5 5-2.7 7 2.8 5-2.1v13.1l-5 2.6-7-2.8-5 2.1V6.5Z" />
    <path d="M8.5 3.8v13.8M15.5 6.6v13.1" />
    <circle cx="10.2" cy="10.5" r="1" fill="currentColor" stroke="none" />
  </Svg>
);

export const IconRadio = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4" y="8" width="16" height="12" rx="2.2" />
    <circle cx="9.5" cy="14" r="3" />
    <path d="M14.5 12h3M14.5 15h3M8 4.5l3 3.5M16.8 3.8l-1.8 3.6" />
  </Svg>
);

export const IconGear = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="3.1" />
    <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" />
  </Svg>
);

export const IconClose = (p: IconProps) => (
  <Svg {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </Svg>
);

export const IconSpeaker = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 9.5h3.4L12 5.5v13l-4.6-4H4v-5Z" />
    <path d="M15.2 9a4.2 4.2 0 0 1 0 6M17.8 6.5a7.8 7.8 0 0 1 0 11" />
  </Svg>
);

export const IconArrowRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4.5 12h14M13 6.5l5.5 5.5L13 17.5" />
  </Svg>
);

export const IconArrowUp = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 19V5M6.5 10.5 12 5l5.5 5.5" />
  </Svg>
);

export const IconArrowDown = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 5v14M6.5 13.5 12 19l5.5-5.5" />
  </Svg>
);

export const IconLock = (p: IconProps) => (
  <Svg {...p}>
    <rect x="5" y="10.5" width="14" height="10" rx="2" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.3v2.6" />
  </Svg>
);

export const IconCheck = (p: IconProps) => (
  <Svg {...p}>
    <path d="m4.8 12.5 4.5 4.5 9.9-10" />
  </Svg>
);

export const IconPlay = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8 5.5 18 12 8 18.5v-13Z" />
  </Svg>
);

export const IconPause = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8.5 5.5v13M15.5 5.5v13" />
  </Svg>
);

export const IconBack = (p: IconProps) => (
  <Svg {...p}>
    <path d="M19.5 12h-14M11 6.5 5.5 12 11 17.5" />
  </Svg>
);

export const IconSpark = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18l-1.8-5.4-5.7-1.8L10.2 9 12 3.5Z" />
    <path d="M19 16.5v3M17.5 18h3M5 5v2.5M3.75 6.25h2.5" />
  </Svg>
);

export const IconHome = (p: IconProps) => (
  <Svg {...p}>
    <path d="m3.5 11.5 8.5-7 8.5 7M5.5 10v9h13v-9" />
    <path d="M10 19v-5h4v5" />
  </Svg>
);

export const IconLayers = (p: IconProps) => (
  <Svg {...p}>
    <path d="m12 3.5 8.5 4.4L12 12.3 3.5 7.9 12 3.5Z" />
    <path d="m4 12 8 4.2 8-4.2M4 16.1l8 4.2 8-4.2" />
  </Svg>
);

export const IconHelp = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9.5 9.3c.2-1.4 1.1-2.2 2.5-2.2 1.5 0 2.5.9 2.5 2.2 0 2-2.4 2-2.4 4" />
    <circle cx="12" cy="17" r=".8" fill="currentColor" stroke="none" />
  </Svg>
);
