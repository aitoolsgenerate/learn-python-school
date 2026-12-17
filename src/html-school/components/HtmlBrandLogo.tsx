export function Html5ShieldIcon({ size = 30 }: { size?: number }) {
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
      <path d="M5 3L7 25.6L16 29L25 25.6L27 3H5Z" fill="#E34F26" />
      <path d="M16 5V26.9L23.3 24.1L25 5H16Z" fill="#F06529" />
      <path
        d="M16 12.6H11.5L11.2 9.4H16V6.3H8L8.8 15.7H16V12.6ZM16 20.6L15.9 20.7L12.5 19.7L12.3 17.2H9.2L9.6 22.1L16 24V20.6Z"
        fill="#EBEBEB"
      />
      <path
        d="M16 12.6V15.7H19.9L19.5 19.7L16 20.7V24L22.4 22.1L23.2 12.6H16ZM16 6.3V9.4H23.7L24 6.3H16Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function HtmlBrandLogo({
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
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E34F26] rounded-md"
    >
      <Html5ShieldIcon size={30} />
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#10243A]'
        }`}
      >
        Learn HTML School
      </span>
    </button>
  );
}
