import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ ssrBuild }) => ({
  plugins: [react()],
  publicDir: ssrBuild ? false : "public",
  ssr: { noExternal: ["react-helmet-async", "react-router-dom", "react-router"] },
  build: {
    rollupOptions: ssrBuild ? {} : {
      output: { manualChunks: { vendor: ["react", "react-dom", "react-router-dom"], motion: ["framer-motion"] } },
    },
    target: "es2018",
    sourcemap: false,
  },
  server: { host: true, port: 3000 },
  preview: { host: true, port: 4173 },
}));
