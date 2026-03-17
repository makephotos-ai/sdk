import { defineConfig } from "tsup";
import path from "path";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  splitting: false,
  sourcemap: true,
  esbuildOptions(options) {
    options.alias = {
      "@platform": path.resolve(__dirname, "../../src/lib"),
    };
  },
});
