import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { MobileActionBar } from "./MobileActionBar";

export function SiteShell({
  children,
  solidNavbar = false,
}: {
  children: ReactNode;
  solidNavbar?: boolean;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-ivory pb-14 md:pb-0">
      <Navbar solidByDefault={solidNavbar} />
      <main className="flex-1">{children}</main>
      <Footer />
      <div className="hidden md:block">
        <FloatingWhatsApp />
      </div>
      <MobileActionBar />
    </div>
  );
}
