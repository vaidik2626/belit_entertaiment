"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { usePageTransition } from "@/components/motion/PageTransition";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";
import type { InquiryType } from "@/content/copy";
import { requestInquiry } from "@/lib/inquiry";

type Props = ComponentProps<typeof Link> & {
  href: string;
  onNavigate?: () => void;
  /** Pre-select this inquiry type in the contact form */
  inquiry?: InquiryType;
};

/**
 * The site's one link component.
 * - In-page anchors ("/#about") smooth-scroll on the homepage.
 * - Other internal routes play the page transition before navigating.
 * - External links open in a new tab.
 * - `inquiry` pre-selects the contact form's inquiry type.
 */
export function SmartLink({ href, onClick, onNavigate, inquiry, children, ...rest }: Props) {
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();
  const { navigate } = usePageTransition();
  const external = /^(https?:|mailto:|tel:)/.test(href);

  if (external) {
    const newTab = /^https?:/.test(href);
    return (
      <a
        href={href}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        onClick={onClick}
        {...(rest as ComponentProps<"a">)}
      >
        {children}
      </a>
    );
  }

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (inquiry) requestInquiry(inquiry);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const hash = href.match(/^\/?#(.+)$/)?.[1];
    // "#id" always means this page; "/#id" means the homepage.
    if (hash && (href.startsWith("#") || pathname === "/")) {
      e.preventDefault();
      onNavigate?.();
      // Give an open menu a moment to release the scroll lock first.
      if (onNavigate) setTimeout(() => scrollTo(hash), 60);
      else scrollTo(hash);
      history.replaceState(null, "", hash === "top" ? pathname : `${pathname}#${hash}`);
      return;
    }

    e.preventDefault();
    onNavigate?.();
    const targetPath = href.split("#")[0] || "/";
    if (targetPath === pathname) scrollTo(0);
    else navigate(href);
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
