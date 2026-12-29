# clone-tabnews-ia

Clone do [TabNews](https://tabnews.com.br), feito para o [curso.dev](https://curso.dev) com a ajuda de agentes de IA. O TabNews é uma plataforma de conteúdo voltada para quem trabalha com programação e tecnologia, com publicações e comentários.

## Stack

- Next.js 16 (App Router)
- React 19
- JavaScript, sem TypeScript
- npm

## Comandos

- `npm install`: instala as dependências
- `npm run dev`: sobe o servidor de desenvolvimento em `http://localhost:3000`
- `npm run build`: gera o build de produção
- `npm start`: serve o build de produção
- `npm test`: gera o build, sobe o servidor em uma porta livre, roda os testes do Vitest e desliga o servidor
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar os arquivos

## Hook de pre-commit

O Husky roda o lint-staged antes de cada commit. Nos arquivos em stage, o ESLint (`--fix`) e o Prettier (`--write`) corrigem o que for possível e incluem a correção no commit. Se sobrar erro, o commit é cancelado e os arquivos voltam ao estado anterior.

O `npm install` ativa o hook pelo script `prepare`. A configuração fica em `.husky/pre-commit` e na chave `lint-staged` do `package.json`.
