import { Link } from 'react-router-dom';

export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0878E8] rounded-md"
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="8" fill={inverted ? '#0878E8' : '#10243A'} />
        <path
          d="M16 7C12.2 7 11.5 8.6 11.5 10.6V13.2H16.2V14.2H9.6C8 14.2 7 15.4 7 17.5C7 19.6 7.9 21 9.6 21H11.4V18.6C11.4 16.8 12.8 15.4 14.8 15.4H18.4C19.8 15.4 20.6 14.5 20.6 13.1V10.6C20.6 8.6 19.4 7 16 7ZM13.7 9.4C14.3 9.4 14.8 9.9 14.8 10.5C14.8 11.1 14.3 11.6 13.7 11.6C13.1 11.6 12.6 11.1 12.6 10.5C12.6 9.9 13.1 9.4 13.7 9.4Z"
          fill="#FFFFFF"
        />
        <path
          d="M16 25C19.8 25 20.5 23.4 20.5 21.4V18.8H15.8V17.8H22.4C24 17.8 25 16.6 25 14.5C25 12.4 24.1 11 22.4 11H20.6V13.4C20.6 15.2 19.2 16.6 17.2 16.6H13.6C12.2 16.6 11.4 17.5 11.4 18.9V21.4C11.4 23.4 12.6 25 16 25ZM18.3 22.6C17.7 22.6 17.2 22.1 17.2 21.5C17.2 20.9 17.7 20.4 18.3 20.4C18.9 20.4 19.4 20.9 19.4 21.5C19.4 22.1 18.9 22.6 18.3 22.6Z"
          fill="#19C37D"
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#10243A]'
        }`}
      >
        Learn Python School
      </span>
    </Link>
  );
}
