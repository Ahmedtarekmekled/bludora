import { lazy } from "react";
import ClientOnly from "./ClientOnly";

const LightRays = lazy(() => import("./reactbits/LightRays"));

/** Soft light from above on every inner page. */
export default function PageLight() {
  return (
    <div aria-hidden="true" className="page-light">
      <ClientOnly>
        <LightRays raysOrigin="top-center" raysColor="#5b7bff" raysSpeed={0.7} lightSpread={0.9} rayLength={1.6} intensity={0.9} followMouse={false} maxDevicePixelRatio={1} />
      </ClientOnly>
    </div>
  );
}
