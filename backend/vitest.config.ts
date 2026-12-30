import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    setupFiles: ["./tests/setup.ts"],
    // Tests share one database, so test files must run one after another
    fileParallelism: false,
  },
});
