# clone-tabnews-ia

Clone do [TabNews](https://tabnews.com.br), feito para o [curso.dev](https://curso.dev) com a ajuda de agentes de IA. O TabNews é uma plataforma de conteúdo voltada para quem trabalha com programação e tecnologia, com publicações e comentários.

## Stack

- Node.js 26
- Next.js 16 (App Router)
- React 19
- JavaScript, sem TypeScript
- npm
- PostgreSQL 19.0, com Docker Compose

## Versão do Node.js

A versão fica em `engines.node`, no `package.json`. O CI e a Vercel leem esse campo. O `.nvmrc` repete a versão para o nvm: dentro do projeto, `nvm install` e `nvm use` usam ela por padrão. Ao trocar de versão, altere os dois arquivos.

## Comandos

- `npm install`: instala as dependências
- `npm run dev`: sobe o servidor de desenvolvimento em `http://localhost:3000`
- `npm run build`: gera o build de produção
- `npm start`: serve o build de produção
- `npm run db:up`: sobe o banco local e espera ele aceitar conexões
- `npm run db:down`: desliga o banco local e mantém os dados
- `npm test`: sobe o banco local, gera o build, sobe o servidor em uma porta livre, roda os testes do Vitest e desliga o servidor (o banco continua ligado)
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar os arquivos

## Testes

Toda rota, seja página ou API, precisa de um teste E2E. O teste faz requisições HTTP ao servidor de verdade e usa o banco de verdade, sem mocks. Ao criar ou alterar uma rota, crie ou atualize o teste dela na mesma mudança.

O ESLint bloqueia os métodos de mock do `vi` em `tests/`, e o Vitest reprova o teste que termina sem executar nenhum `expect`.

Os testes ficam em `tests/`, e os da API seguem o caminho da rota: `/api/v1/status` é testada em `tests/api/v1/status.test.js`. O endereço do servidor vem de `inject("baseUrl")`.

## Banco de dados local

O Postgres roda no Docker, configurado no `compose.yaml`, e aceita conexões em `localhost:5432`. As credenciais ficam no `.env.development`, que vai para o Git porque só vale para o banco local e o do CI. Nunca coloque nele credenciais de produção ou de serviços externos: os outros arquivos `.env*` são ignorados pelo Git e servem para isso.

O usuário, a senha e o nome do banco só valem na primeira vez que ele sobe. Para mudar depois, altere no próprio banco ou apague os dados com `docker compose down --volumes`.

## Banco de dados na Vercel

Quando a variável `DATABASE_URL` existe, ela é usada no lugar das `POSTGRES_*`, e a conexão exige SSL com certificado válido. Um `sslmode` na própria URL tem prioridade sobre esse padrão. Cadastre a variável nas configurações do projeto na Vercel, nunca em um arquivo do repositório. Os testes ignoram a `DATABASE_URL` e usam sempre o banco local.

## Fluxo de trabalho no Git

O projeto segue o [GitHub Flow](https://docs.github.com/pt/get-started/using-github/github-flow). Toda mudança entra na `main` por um pull request, nunca por commit direto.

1. Atualize a `main` antes de criar a branch: `git switch main && git pull --ff-only`.
2. Crie a branch a partir dela: `git switch -c nome-da-branch`.
3. Faça os commits, envie a branch e abra o pull request para a `main`.
4. Faça o merge só depois que todos os checks do CI passarem.
5. Depois do merge, apague a branch local e a remota. O `gh pr merge --merge --delete-branch` faz o merge e apaga as duas.

## Hook de pre-commit

O Husky roda o lint-staged antes de cada commit. Nos arquivos em stage, o ESLint (`--fix`) e o Prettier (`--write`) corrigem o que for possível e incluem a correção no commit. Se sobrar erro, o commit é cancelado e os arquivos voltam ao estado anterior.

O `npm install` ativa o hook pelo script `prepare`. A configuração fica em `.husky/pre-commit` e na chave `lint-staged` do `package.json`.
