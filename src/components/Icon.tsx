interface IconProps {
  name:
    | "check"
    | "plus"
    | "trash"
    | "spark"
    | "calendar"
    | "flame"
    | "chart";
  size?: number;
}

export function Icon({ name, size = 20 }: IconProps) {
  const paths: Record<IconProps["name"], React.ReactNode> = {
    check: <path d="m5 12 4 4L19 6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    trash: (
      <>
        <path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14" />
        <path d="M10 11v6M14 11v6" />
      </>
    ),
    spark: <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />,
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    flame: <path d="M12 22c4 0 7-3 7-7 0-3-2-5-4-7 0 3-1 4-3 5 1-4-1-7-3-9 0 4-4 6-4 11 0 4 3 7 7 7Z" />,
    chart: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20V7" />
        <path d="M2 20h22" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
