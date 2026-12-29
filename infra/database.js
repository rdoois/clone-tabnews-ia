import { Pool } from "pg";

const pool = new Pool({
  host: process.env.POSTGRES_HOST,
  port: process.env.POSTGRES_PORT,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  connectionTimeoutMillis: 5000,
});

// Sem este tratamento, a queda de uma conexão ociosa (ao reiniciar o banco,
// por exemplo) derrubaria o servidor. A próxima consulta abre outra conexão.
pool.on("error", (error) => {
  console.error("Conexão ociosa com o banco encerrada:", error);
});

export function query(text, values) {
  return pool.query(text, values);
}
