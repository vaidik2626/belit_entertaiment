import type { ReactNode } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { SmartLink } from "./SmartLink";
import type { InquiryType } from "@/content/copy";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "dark";

const base =
  "btn group relative inline-flex h-[3.25rem] shrink-0 items-center whitespace-nowrap justify-center gap-3 overflow-hidden px-7 font-sans text-[0.9375rem] font-semibold tracking-[-0.005em] transition-colors duration-500";

const variants: Record<Variant, string> = {
  solid: "bg-bone text-ink",
  outline: "border border-bone/30 text-bone hover:border-bone",
  dark: "bg-ink text-bone hover:text-ink",
};

/** The label rolls up to a second copy on hover — a small, physical response. */
function Label({ children }: { children: ReactNode }) {
  return (
    <span data-magnetic-inner className="relative block overflow-hidden">
      <span className="btn-roll block">
        <span className="block">{children}</span>
        <span className="absolute left-0 top-full block" aria-hidden="true">
          {children}
        </span>
      </span>
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
  className,
  icon,
  onNavigate,
  inquiry,
}: {
  href: string;
  onNavigate?: () => void;
  /** Pre-select this inquiry type in the contact form */
  inquiry?: InquiryType;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <Magnetic>
      <SmartLink href={href} onNavigate={onNavigate} inquiry={inquiry} className={cn(base, variants[variant], className)} data-cursor="hover">
        <span className="btn-fill" aria-hidden="true" />
        <Label>{children}</Label>
        {icon}
      </SmartLink>
    </Magnetic>
  );
}

export function Button({
  children,
  variant = "solid",
  className,
  icon,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; icon?: ReactNode }) {
  return (
    <Magnetic>
      <button className={cn(base, variants[variant], "disabled:cursor-not-allowed disabled:opacity-60", className)} {...rest}>
        <span className="btn-fill" aria-hidden="true" />
        <Label>{children}</Label>
        {icon}
      </button>
    </Magnetic>
  );
}
