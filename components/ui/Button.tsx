import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  external?: boolean;
  icon?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external = true,
  icon = false,
}: ButtonProps) {
  return (
    <Link
      href={href}
      data-cursor="link"
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "group relative inline-flex items-center gap-2 overflow-hidden px-8 py-4 font-sans text-[11px] uppercase tracking-eyebrow transition-colors duration-500",
        variant === "primary" &&
          "border border-navy-light bg-navy-deep text-bone hover:text-void",
        variant === "ghost" &&
          "border border-white/20 text-bone hover:border-navy-light",
        className,
      )}
    >
      {variant === "primary" && (
        <span className="absolute inset-0 -translate-x-full bg-bone transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
      )}
      <span className="relative z-10">{children}</span>
      {icon && (
        <ArrowUpRight
          className="relative z-10 h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.5}
        />
      )}
    </Link>
  );
}
