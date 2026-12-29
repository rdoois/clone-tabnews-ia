import { expect, test, vi } from "vitest";

const variavelNaoUsada = "o no-unused-vars deve apontar esta linha";

test("usa um mock", () => {
  const mock = vi.fn(() => 1);

  expect(mock()).toBe(1);
});

test("tem um expect que nunca é executado", () => {
  const semItens = [];

  semItens.forEach((item) => {
    expect(item).toBe(1);
  });
});
