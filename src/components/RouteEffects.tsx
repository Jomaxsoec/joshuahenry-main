import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToTop } from "@/lib/smooth-scroll";

const SITE = "Joshua Marion Henry";

const titles: Record<string, string> = {
  "/": `${SITE} — AI/ML & Data Engineer`,
  "/about": `About — ${SITE}`,
  "/projects": `Projects — ${SITE}`,
  "/internship": `Data Engineering Internship — ${SITE}`,
  "/cybersecurity": `Cybersecurity — ${SITE}`,
  "/ai-systems": `AI Systems — ${SITE}`,
  "/certifications": `Certifications — ${SITE}`,
  "/contact": `Contact — ${SITE}`,
};

/** Resets scroll and sets the tab title on every route change. */
const RouteEffects = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToTop();
    document.title = titles[pathname] ?? `Page not found — ${SITE}`;
  }, [pathname]);

  return null;
};

export default RouteEffects;
