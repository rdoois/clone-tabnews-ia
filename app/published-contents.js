import { connection } from "next/server";

// A API informa o total de publicações (sem comentários) neste cabeçalho,
// então basta pedir uma página com um único item.
const CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";
const TOTAL_HEADER = "x-pagination-total-rows";
const CACHE_SECONDS = 60;

async function fetchTotal() {
  try {
    const response = await fetch(CONTENTS_URL, {
      next: { revalidate: CACHE_SECONDS },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      throw new Error(`A API respondeu com status ${response.status}`);
    }

    const total = Number.parseInt(response.headers.get(TOTAL_HEADER), 10);

    if (Number.isNaN(total)) {
      throw new Error(`Cabeçalho ${TOTAL_HEADER} ausente ou inválido`);
    }

    return total;
  } catch (error) {
    console.error("Falha ao ler o total de conteúdos do TabNews:", error);
    return null;
  }
}

export default async function PublishedContents() {
  // Garante que a leitura aconteça só nos acessos, e nunca durante o build.
  await connection();

  const total = await fetchTotal();

  if (total === null) {
    return "Total de conteúdos publicados indisponível no momento";
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}
