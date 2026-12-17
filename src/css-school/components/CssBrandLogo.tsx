export function Css3ShieldIcon({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M5 3L7 25.6L16 29L25 25.6L27 3H5Z" fill="#1572B6" />
      <path d="M16 5V26.9L23.3 24.1L25 5H16Z" fill="#33A9DC" />
      <path
        d="M16 12.5H11.2L11 9.4H16V6.3H7.9L8.2 9.4L8.9 15.6H16V12.5ZM16 20.6L15.9 20.6L12.5 19.7L12.3 17.2H9.2L9.6 22.1L16 24V20.6Z"
        fill="#EBEBEB"
      />
      <path
        d="M16 12.5V15.6H19.9L19.5 19.7L16 20.6V24L22.4 22.1L23.4 12.5H16ZM16 6.3V9.4H23.7L24 6.3H16Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function CssBrandLogo({
  onClick,
  inverted = false,
}: {
  onClick?: () => void;
  inverted?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1572B6] rounded-md"
    >
      <Css3ShieldIcon size={30} />
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#10243A]'
        }`}
      >
        Learn CSS School
      </span>
    </button>
  );
}
