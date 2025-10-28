import Link from 'next/link';

const PixelGamepadIcon = () => (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-primary"
    >
        <path fillRule="evenodd" clipRule="evenodd" d="M4 10H6V8H10V6H12V4H16V6H18V8H22V10H24V14H22V16H18V18H16V20H12V18H10V16H6V14H4V10ZM10 12H8V14H10V12ZM16 10H14V12H16V10ZM18 12H20V14H18V12ZM12 14H10V16H12V14ZM18 14H16V16H18V14Z" fill="currentColor"/>
    </svg>
)


export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Back to homepage">
      <PixelGamepadIcon />
      <span className="hidden font-headline text-xl font-bold text-foreground sm:inline-block">
        Games Hub
      </span>
    </Link>
  );
}
