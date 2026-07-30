import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,

    environment: "node",

    include: [
      "tests/**/*.test.ts"
    ],

    coverage: {
      provider: "v8",

      reporter: [
        "text",
        "html"
      ],

      reportsDirectory:
        "./coverage",

      exclude: [
        "src/server.ts",
        "src/openapi/generate.ts",
        "dist/**"
      ],

      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80
      }
    }
  }
});