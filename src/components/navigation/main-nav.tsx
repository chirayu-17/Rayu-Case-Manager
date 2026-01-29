"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { DesktopSidebar } from "./desktop-sidebar";
import { MobileBottomNav } from "./mobile-bottom-nav";
import { useEffect, useState } from "react";

export function MainNav() {
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Avoid hydration mismatch by rendering a placeholder or null on the server.
    return (
        <aside className="hidden md:flex flex-col fixed top-0 left-0 h-full w-56 bg-black border-r border-border" />
    );
  }

  return isMobile ? <MobileBottomNav /> : <DesktopSidebar />;
}
