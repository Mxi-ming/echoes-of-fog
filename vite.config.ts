import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    target: "es2020",
    cssCodeSplit: false,
    chunkSizeWarningLimit: 1500,
  },
  server: {
    host: "127.0.0.1",
    port: 5181,
    watch: {
      ignored: ["**/.tmp/**", "**/*.tmpdir/**"],
    },
  },
  preview: {
    host: "127.0.0.1",
    port: 4181,
  },
  test: {
    environment: "node",
    globals: true,
    include: ["src/test/**/*.test.ts"],
    setupFiles: ["src/test/setup.ts"],
  },
});
