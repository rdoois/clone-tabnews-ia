import { Suspense } from "react";
import ConfettiOnLoad from "./confetti-on-load";
import PublishedContents from "./published-contents";

export default function Home() {
  return (
    <main>
      <ConfettiOnLoad />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        <Suspense fallback="Carregando o total de conteúdos publicados…">
          <PublishedContents />
        </Suspense>
      </p>
      <a href="https://www.tabnews.com.br">Acesse o site oficial do TabNews</a>
    </main>
  );
}
