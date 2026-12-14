import type { ReactNode } from "react";
import Header from "./Header.tsx";
import Footer from "./Footer.tsx";

type LayoutProps = {
  antalFavoriter: number; // Layout skickar bara vidare till Header
  onNollstall: () => void; // Nollställer favoriter
  children: ReactNode;
};

export default function Layout({ antalFavoriter, onNollstall, children }: LayoutProps) {
  return (
    // Skicka vidare funktionen som nollställer favoriter till Header
    <>
      <Header antalFavoriter={antalFavoriter} onNollstall={onNollstall} />
      <main id="start">{children}</main>
      <Footer />
    </>
  );
}
