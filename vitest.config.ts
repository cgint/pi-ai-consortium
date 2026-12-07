import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: false,
    setupFiles: ["test/setup-env.ts"],
    exclude: ["**/node_modules/**", "dist/**"],
  },
});
