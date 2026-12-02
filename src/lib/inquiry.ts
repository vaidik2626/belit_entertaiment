"use client";

import type { InquiryType } from "@/content/copy";

/**
 * Lets any CTA pre-select the contact form's inquiry type.
 * The choice is stored for the session (so it survives navigating from
 * another page to /#contact) and broadcast to a contact form already on screen.
 */
const KEY = "belit:inquiry";
export const INQUIRY_EVENT = "belit:inquiry";

export function requestInquiry(type: InquiryType) {
  try {
    sessionStorage.setItem(KEY, type);
  } catch {}
  window.dispatchEvent(new CustomEvent<InquiryType>(INQUIRY_EVENT, { detail: type }));
}

/** Read and clear a pending request (called by the contact form on mount). */
export function takePendingInquiry(): InquiryType | null {
  try {
    const v = sessionStorage.getItem(KEY) as InquiryType | null;
    sessionStorage.removeItem(KEY);
    return v;
  } catch {
    return null;
  }
}
