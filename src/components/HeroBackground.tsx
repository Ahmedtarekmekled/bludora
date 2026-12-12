import { lazy, Suspense } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

const DotGrid = lazy(() => import("./reactbits/DotGrid"));

export default function HeroBackground() {
  const interactive = useMediaQuery("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  if (!interactive) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Suspense fallback={null}>
        <DotGrid dotSize={2} gap={16} baseColor="#b9c9df" activeColor="#6f92d1" opacity={0.8}
          proximity={90} strength={0.35} glow={0} intro={false} clickShock={false} dpr={1.5} />
      </Suspense>
    </div>
  );
}
