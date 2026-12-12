import { build } from "vite";
import configure from "../vite.config.mjs";

// Import the shared ES module directly for both builds.
async function buildSite(ssrBuild) {
  const config = configure({ command: "build", mode: "production", ssrBuild });
  await build({
    ...config,
    configFile: false,
    build: {
      ...config.build,
      ...(ssrBuild ? { ssr: "src/entry-server.tsx", outDir: "dist-ssr" } : {}),
    },
  });
}

if (!process.argv.includes("--ssr-only")) await buildSite(false);
await buildSite(true);
