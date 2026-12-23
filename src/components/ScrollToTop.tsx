import { useEffect, type RefObject } from "react";
import type { Location } from "react-router-dom";

export default function ScrollToTop({ scrollArea, location }: { scrollArea: RefObject<HTMLDivElement>; location: Location }) {
  const { pathname, hash } = location;
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else {
      scrollArea.current?.scrollTo(0, 0);
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, scrollArea]);
  return null;
}
