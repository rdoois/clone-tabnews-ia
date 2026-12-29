import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const NO_MOCKS = "Os testes não usam mocks. Veja a seção Testes do AGENTS.md.";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    ...vitest.configs.recommended,
    files: ["tests/**/*.test.js"],
  },
  {
    // Inclui os arquivos de apoio, para que o mock não se esconda em um deles.
    files: ["tests/**/*.js"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: NO_MOCKS,
          doMock: NO_MOCKS,
          importMock: NO_MOCKS,
          mockObject: NO_MOCKS,
          fn: NO_MOCKS,
          spyOn: NO_MOCKS,
          stubGlobal: NO_MOCKS,
          stubEnv: NO_MOCKS,
          useFakeTimers: NO_MOCKS,
          setSystemTime: NO_MOCKS,
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
