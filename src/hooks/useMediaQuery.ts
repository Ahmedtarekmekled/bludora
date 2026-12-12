import { useEffect, useState } from "react";

export function useMediaQuery(query: string) {
  // Prerender and hydrate the same static content before enabling enhancements.
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}
