import Link from "next/link";
import { Magnetic } from "@/components/animations/Magnetic";
import { cn } from "@/lib/utils/cn";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[box-shadow,background-color,border-color,filter] duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "bg-[linear-gradient(110deg,#125a8c,#1a72a9_55%,#157a72)] text-white shadow-[0_10px_24px_-12px_rgba(31,127,191,0.8)] hover:brightness-110 hover:shadow-[0_16px_34px_-14px_rgba(31,127,191,0.9)]",
  secondary: "border border-field bg-surface text-navy hover:border-blue/60 hover:bg-mist/60",
  ghost: "text-link hover:bg-mist",
};

const sizes = { sm: "px-4 py-2 text-sm", md: "px-6 py-3 text-[0.95rem]", lg: "px-7 py-3.5 text-base" };

type Style = { variant?: keyof typeof variants; size?: keyof typeof sizes };

export const buttonClass = ({ variant = "primary", size = "md" }: Style = {}, className?: string) =>
  cn(base, variants[variant], sizes[size], className);

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  external,
}: Style & { href: string; className?: string; children: React.ReactNode; external?: boolean }) {
  const classes = buttonClass({ variant, size }, className);
  return (
    <Magnetic>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <Link href={href} className={classes}>
          {children}
        </Link>
      )}
    </Magnetic>
  );
}
