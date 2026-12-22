import { defineConfig } from "tsdown";

export default defineConfig({
  entry: "./src/index.ts",
  format: "esm",
  outDir: "./dist",
  clean: true,
  deps: {
    alwaysBundle: [/@tasked-thing\/.*/],
    neverBundle: ["cloudflare:workers"],
  },
});
