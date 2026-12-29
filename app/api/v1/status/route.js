import { connection } from "next/server";
import { query } from "../../../../infra/database";

// O server_version pode trazer o nome do pacote depois do número, como em
// "19.0 (Debian 19.0-2.pgdg13+1)", e só o número interessa aqui.
const DATABASE_STATUS_QUERY = `
  SELECT
    split_part(current_setting('server_version'), ' ', 1) AS version,
    current_setting('max_connections')::int AS max_connections,
    (
      SELECT count(*)::int
      FROM pg_stat_activity
      WHERE datname = current_database() AND backend_type = 'client backend'
    ) AS opened_connections
`;

export async function GET() {
  // Garante que o status seja lido a cada acesso, e nunca durante o build.
  await connection();

  const { rows } = await query(DATABASE_STATUS_QUERY);

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: rows[0],
    },
  });
}
