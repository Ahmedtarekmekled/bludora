import { Suspense, useEffect, useState, type ReactNode } from "react";

/** Mounts WebGL layers after hydration, so the prerendered HTML never waits for them. */
export default function ClientOnly({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? <Suspense fallback={null}>{children}</Suspense> : null;
}
