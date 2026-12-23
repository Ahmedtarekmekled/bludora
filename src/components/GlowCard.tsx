import type { ReactNode } from "react";
import BorderGlow from "./reactbits/BorderGlow";

export default function GlowCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <BorderGlow className={`glow-card ${className}`} backgroundColor="#0c1130" borderRadius={20} glowRadius={34} glowIntensity={0.9}
      glowColor="232 100 68" colors={["#3a4dff", "#5fe3ff", "#6f7dff"]} fillOpacity={0.35}>
      {children}
    </BorderGlow>
  );
}
