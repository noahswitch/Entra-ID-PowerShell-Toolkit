import React from "react";

type IconProps = { size?: number; className?: string };

const wrap = (children: React.ReactNode, size = 16, className?: string) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const icons: Record<string, (p: IconProps) => JSX.Element> = {
  plug: ({ size, className }) =>
    wrap(
      <>
        <path d="M12 22v-5" />
        <path d="M9 8V2M15 8V2" />
        <path d="M18 8V5a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v3a5 5 0 0 0 5 5h2a5 5 0 0 0 5-5Z" />
      </>,
      size,
      className
    ),
  user: ({ size, className }) =>
    wrap(
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
      </>,
      size,
      className
    ),
  users: ({ size, className }) =>
    wrap(
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1" />
        <path d="M16 5.5a3.5 3.5 0 0 1 0 6.9M21.5 20v-1a5 5 0 0 0-3.5-4.7" />
      </>,
      size,
      className
    ),
  monitor: ({ size, className }) =>
    wrap(
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>,
      size,
      className
    ),
  shield: ({ size, className }) =>
    wrap(
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" />
        <path d="M9.5 12l1.8 1.8L15 10" />
      </>,
      size,
      className
    ),
  grid: ({ size, className }) =>
    wrap(
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>,
      size,
      className
    ),
  lock: ({ size, className }) =>
    wrap(
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>,
      size,
      className
    ),
  smartphone: ({ size, className }) =>
    wrap(
      <>
        <rect x="6" y="2" width="12" height="20" rx="2.5" />
        <path d="M11 18h2" />
      </>,
      size,
      className
    ),
  sliders: ({ size, className }) =>
    wrap(
      <>
        <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M18 18h2" />
        <circle cx="15" cy="6" r="2" />
        <circle cx="9" cy="12" r="2" />
        <circle cx="15" cy="18" r="2" />
      </>,
      size,
      className
    ),
  package: ({ size, className }) =>
    wrap(
      <>
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
      </>,
      size,
      className
    ),
  rocket: ({ size, className }) =>
    wrap(
      <>
        <path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2c.8-.8.8-2 0-3s-2.2-.8-3 0Z" />
        <path d="M9 12c1.5-6 5-9 11-9 0 6-3 9.5-9 11l-2-2Z" />
        <circle cx="15" cy="9" r="1.4" />
      </>,
      size,
      className
    ),
  link: ({ size, className }) =>
    wrap(
      <>
        <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7L11 7" />
        <path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7L13 17" />
      </>,
      size,
      className
    ),
  terminal: ({ size, className }) =>
    wrap(
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 9l3 3-3 3M13 15h4" />
      </>,
      size,
      className
    ),
  wifi: ({ size, className }) =>
    wrap(
      <>
        <path d="M2 8.5a15 15 0 0 1 20 0" />
        <path d="M5 12a10 10 0 0 1 14 0" />
        <path d="M8.5 15.5a5 5 0 0 1 7 0" />
        <circle cx="12" cy="19" r="1" />
      </>,
      size,
      className
    ),
  "bar-chart": ({ size, className }) =>
    wrap(
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </>,
      size,
      className
    ),
  search: ({ size, className }) =>
    wrap(
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.2-3.2" />
      </>,
      size,
      className
    ),
  copy: ({ size, className }) =>
    wrap(
      <>
        <rect x="9" y="9" width="12" height="12" rx="2" />
        <path d="M5 15V5a2 2 0 0 1 2-2h10" />
      </>,
      size,
      className
    ),
  check: ({ size, className }) =>
    wrap(<path d="M4 12l5 5L20 6" />, size, className),
  download: ({ size, className }) =>
    wrap(
      <>
        <path d="M12 3v12M7 11l5 5 5-5" />
        <path d="M4 20h16" />
      </>,
      size,
      className
    ),
  book: ({ size, className }) =>
    wrap(
      <>
        <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" />
        <path d="M4 19a2 2 0 0 1 2-2h13" />
      </>,
      size,
      className
    ),
  code: ({ size, className }) =>
    wrap(<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14" />, size, className),
  x: ({ size, className }) => wrap(<path d="M6 6l12 12M18 6 6 18" />, size, className),
};

export function Icon({
  name,
  size = 16,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const Cmp = icons[name] ?? icons.code;
  return Cmp({ size, className });
}
