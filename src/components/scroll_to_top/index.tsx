import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let target: HTMLElement | null;
    if (hash) {
      // A malformed or unresolved fragment must not reset the page scroll.
      try {
        target = document.getElementById(decodeURIComponent(hash.slice(1)));
      } catch {
        return;
      }
      if (!target) return;
      const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      window.scrollTo(0, Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight));
    } else {
      window.scrollTo(0, 0);
      target = document.querySelector("main");
    }

    if (target) {
      const temporaryTabIndex = !target.hasAttribute("tabindex");
      if (temporaryTabIndex) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      if (temporaryTabIndex) target.removeAttribute("tabindex");
    }
  }, [pathname, hash]);

  return null;
}
