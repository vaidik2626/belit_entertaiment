"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type IntroState = { ready: boolean; markReady: () => void };

const IntroContext = createContext<IntroState>({ ready: true, markReady: () => {} });

/**
 * Coordinates the first-load sequence: the preloader calls `markReady()`
 * as its curtain lifts, and the hero starts its entrance on `ready`.
 */
export function IntroProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  return <IntroContext.Provider value={{ ready, markReady }}>{children}</IntroContext.Provider>;
}

export const useIntro = () => useContext(IntroContext);
