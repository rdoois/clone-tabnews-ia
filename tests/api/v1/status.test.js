import { Client } from "pg";
import { expect, inject, onTestFinished, test } from "vitest";

const statusUrl = `${inject("baseUrl")}/api/v1/status`;

async function connectToDatabase() {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });

  await client.connect();
  onTestFinished(() => client.end());

  return client;
}

test("GET /api/v1/status retorna a data e a hora atual", async () => {
  const before = Date.now();
  const response = await fetch(statusUrl);
  const after = Date.now();

  expect(response.status).toBe(200);

  const { updated_at } = await response.json();
  const updatedAt = new Date(updated_at);

  expect(updatedAt.toISOString()).toBe(updated_at);
  expect(updatedAt.getTime()).toBeGreaterThanOrEqual(before);
  expect(updatedAt.getTime()).toBeLessThanOrEqual(after);
});

test("GET /api/v1/status retorna a versão e o máximo de conexões do banco", async () => {
  const client = await connectToDatabase();
  const { rows } = await client.query("SHOW max_connections");

  const response = await fetch(statusUrl);
  const { database } = (await response.json()).dependencies;

  expect(database.version).toBe("19.0");
  expect(database.max_connections).toBe(Number(rows[0].max_connections));
});

test("GET /api/v1/status conta as conexões abertas no banco", async () => {
  await Promise.all([
    connectToDatabase(),
    connectToDatabase(),
    connectToDatabase(),
  ]);

  const response = await fetch(statusUrl);
  const { database } = (await response.json()).dependencies;

  // As três deste teste e, no mínimo, a que o servidor usou na consulta.
  expect(database.opened_connections).toBeGreaterThanOrEqual(4);
  expect(database.opened_connections).toBeLessThanOrEqual(
    database.max_connections,
  );
});
