import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/start-server.js",
    // A home espera até 5s pela API do TabNews antes de concluir a resposta.
    testTimeout: 15_000,
  },
});
