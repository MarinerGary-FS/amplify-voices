import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Logo({ size = "md", className = "" }: LogoProps) {
  const textClass = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl",
  }[size];

  return (
    <Link
      href="/"
      className={`inline-flex items-baseline gap-0 font-bold tracking-tight text-offwhite ${textClass} ${className}`}
    >
      <span>AMPLIFY V</span>
      <WaveformO />
      <span>ICES</span>
    </Link>
  );
}

function WaveformO() {
  return (
    <svg
      aria-hidden="true"
      style={{ height: "1em", width: "0.78em", verticalAlign: "-0.08em" }}
      viewBox="0 0 36 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse
        cx="18"
        cy="23"
        rx="15"
        ry="20"
        stroke="currentColor"
        strokeWidth="3.5"
        fill="none"
      />
      <path
        d="M3,23 C6.5,15 10,31 13.5,23 C17,15 20.5,31 24,23 C27.5,15 30.5,31 33,23"
        stroke="#810AD3"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
