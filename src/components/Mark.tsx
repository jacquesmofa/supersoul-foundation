/** SuperSoul mark: a soul-flame rising inside a golden halo. Drawn, not a photo (the real logo can replace it). */
export default function Mark({ className = 'h-11 w-11', id = 'mk' }: { className?: string; id?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF1C4" />
          <stop offset=".45" stopColor="#E4B43F" />
          <stop offset="1" stopColor="#B8861F" />
        </linearGradient>
        <radialGradient id={`${id}-r`} cx=".5" cy=".55" r=".5">
          <stop offset="0" stopColor="#463B37" />
          <stop offset="1" stopColor="#2B2422" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill={`url(#${id}-r)`} />
      <circle cx="32" cy="32" r="27.5" fill="none" stroke={`url(#${id}-g)`} strokeWidth="2" />
      <path d="M32 11c7 8.5 13 15.5 13 25a13 13 0 0 1-26 0c0-6.2 3.2-10.6 6.6-14.2.4 3.4 1.6 5.6 3.6 7C28.6 22.4 29.8 16.6 32 11z" fill={`url(#${id}-g)`} />
      <path d="M32.6 30.5c3.4 3.2 5.4 6 5.4 9.1a6 6 0 0 1-11.6 2.1c1.6 1 3.4 1.1 4.8.1 1.9-1.4 2.3-4.2 1.4-11.3z" fill="#2B2422" />
      <circle cx="32" cy="7.6" r="1.9" fill="#FFE7A3" />
    </svg>
  );
}
