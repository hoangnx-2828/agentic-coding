export function FlagVnIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="15"
      viewBox="0 0 20 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="20" height="15" rx="1" fill="#DA251D" />
      <path
        d="M10 3l1.09 3.36H14.6l-2.82 2.05 1.08 3.35L10 9.7l-2.86 2.06 1.08-3.35L5.4 6.36h3.51L10 3z"
        fill="#FFCD00"
      />
    </svg>
  );
}
