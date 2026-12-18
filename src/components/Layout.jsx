import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Nav from "./Nav";
import Footer from "./Footer";
import SmoothScroll from "./SmoothScroll";

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function useTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | Floema® — Spaces for people, made for life.`
      : "Floema® — Spaces for people, made for life.";
  }, [title]);
}
