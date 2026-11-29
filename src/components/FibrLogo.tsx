interface FibrLogoProps {
  className?: string;
}

export function FibrLogo({ className = 'w-8 h-8' }: FibrLogoProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="8" fill="#001026" />
      <path
        d="M18 7.5C18 7.5 11.5 15.2 11.5 20.5C11.5 24.09 14.41 27 18 27C21.59 27 24.5 24.09 24.5 20.5C24.5 15.2 18 7.5 18 7.5Z"
        stroke="#5cb4fd"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 20.8C14.5 22.6 16.05 24.1 18 24.1"
        stroke="#ffffff"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
