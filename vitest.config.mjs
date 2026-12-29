import { defineConfig } from "vitest/config";

// O `next start` não lê este arquivo, então as credenciais do banco são
// carregadas aqui e repassadas ao servidor e aos testes.
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/start-server.js",
    // A home espera até 5s pela API do TabNews antes de concluir a resposta.
    testTimeout: 15_000,
  },
});
