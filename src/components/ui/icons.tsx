// Brand/logo icons — lucide-react no longer ships trademarked brand icons,
// so these small inline SVGs cover the ones this site needs.

type IconProps = {
  size?: number;
  className?: string;
};

export function GithubIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A10.51 10.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45C23.2 24 24 23.22 24 22.25V1.75C24 .78 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function XIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.9 1.5h3.68l-8.04 9.19L24 22.5h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.5h7.59l5.24 6.93L18.9 1.5Zm-1.29 18.83h2.04L6.5 3.56H4.3l13.31 16.77Z" />
    </svg>
  );
}

export function LeetCodeIcon({ size = 16, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 1.5a1.9 1.9 0 0 1 1.37.57l2.9 2.86a1.85 1.85 0 0 1 0 2.63 1.9 1.9 0 0 1-2.65 0l-2.4-2.37-6.3 6.32 3.98 3.98a1.85 1.85 0 0 1 0 2.62 1.9 1.9 0 0 1-2.65 0l-4.02-4.02a3.55 3.55 0 0 1 0-5.02l6.44-6.45a3.55 3.55 0 0 1 2.51-1.13Zm-3.42 12.55a1.85 1.85 0 0 1 2.62 0l2.13 2.13a2.63 2.63 0 0 0 3.71 0l.4-.4a1.85 1.85 0 0 1 2.62 2.62l-.4.4a6.33 6.33 0 0 1-8.95 0l-2.13-2.13a1.85 1.85 0 0 1 0-2.62Zm3.5-4.9h6.6a1.85 1.85 0 0 1 0 3.7h-6.6a1.85 1.85 0 0 1 0-3.7Z" />
    </svg>
  );
}
