"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";

type Props = ComponentProps<typeof Link> & { href: string; onNavigate?: () => void };

/**
 * Link that understands in-page anchors ("/#about"). On the homepage it
 * smooth-scrolls through Lenis; elsewhere it navigates normally and the
 * browser lands on the anchor. External links open in a new tab.
 */
export function SmartLink({ href, onClick, onNavigate, children, ...rest }: Props) {
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();
  const external = /^https?:\/\//.test(href);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} {...(rest as ComponentProps<"a">)}>
        {children}
      </a>
    );
  }

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const hash = href.match(/^\/?#(.+)$/)?.[1];
    // "#id" always means this page; "/#id" means the homepage.
    if (hash && (href.startsWith("#") || pathname === "/")) {
      e.preventDefault();
      onNavigate?.();
      // Give an open menu a moment to release the scroll lock first.
      if (onNavigate) setTimeout(() => scrollTo(hash), 60);
      else scrollTo(hash);
      history.replaceState(null, "", hash === "top" ? pathname : `${pathname}#${hash}`);
    } else {
      onNavigate?.();
    }
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
