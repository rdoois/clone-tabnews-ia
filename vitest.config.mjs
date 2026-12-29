import { defineConfig } from "vitest/config";

// O `next start` não lê este arquivo, então as credenciais do banco são
// carregadas aqui e repassadas ao servidor e aos testes.
process.loadEnvFile(".env.development");

// Os testes usam sempre o banco local, mesmo que exista uma DATABASE_URL no
// ambiente ou em um .env.local. Vazia, ela é ignorada e o Next.js não a troca.
process.env.DATABASE_URL = "";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/start-server.js",
    // A home espera até 5s pela API do TabNews antes de concluir a resposta.
    testTimeout: 15_000,
    // Reprova o teste que termina sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
