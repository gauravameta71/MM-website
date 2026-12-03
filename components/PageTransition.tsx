"use client";

import { createContext, useEffect, useState, ViewTransition } from "react";
import { usePathname } from "next/navigation";

export const InitialEntranceContext = createContext(true);

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [initialPath] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);
  useEffect(() => { if (pathname !== initialPath) setHasNavigated(true); }, [pathname, initialPath]);
  return <InitialEntranceContext.Provider value={!hasNavigated && pathname === initialPath}><ViewTransition key={pathname} name="page-content" share="page-crossfade" enter="page-crossfade" exit="page-crossfade" default="none"><div className="page-transition-content">{children}</div></ViewTransition></InitialEntranceContext.Provider>;
}
