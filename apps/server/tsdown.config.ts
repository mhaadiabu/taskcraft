import { defineConfig } from "vite-plus/pack";

export default defineConfig({
  entry: "./src/index.ts",
  format: "esm",
  outDir: "./dist",
  clean: true,
  deps: {
    alwaysBundle: [/@task-craft\/.*/],
    neverBundle: ["cloudflare:workers"],
  },
});
