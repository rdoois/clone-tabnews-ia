import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";

const NEXT_BIN = createRequire(import.meta.url).resolve("next/dist/bin/next");
const START_TIMEOUT = 30_000;

// Roda uma vez antes dos testes. O Vitest chama a função retornada no final,
// mesmo quando algum teste falha.
export default async function setup(project) {
  // Executa o Next.js sem passar pelo npm, para que o sinal de desligamento
  // chegue direto ao servidor. Com a porta 0, o sistema escolhe uma livre.
  const server = spawn(process.execPath, [NEXT_BIN, "start", "--port", "0"], {
    env: { ...process.env, NODE_ENV: "production" },
    stdio: ["ignore", "pipe", "inherit"],
  });

  async function stop() {
    if (server.exitCode === null && server.signalCode === null) {
      const exited = once(server, "exit");
      server.kill();
      await exited;
    }
  }

  try {
    project.provide("baseUrl", await waitForUrl(server));
  } catch (error) {
    await stop();
    throw error;
  }

  return stop;
}

function waitForUrl(server) {
  return new Promise((resolve, reject) => {
    let output = "";

    const timer = setTimeout(() => {
      reject(new Error(`O servidor não subiu a tempo:\n${output}`));
    }, START_TIMEOUT);

    server.stdout.setEncoding("utf8");
    server.stdout.on("data", (chunk) => {
      output += chunk;
      const url = output.match(/http:\/\/localhost:\d+/)?.[0];

      if (url) {
        clearTimeout(timer);
        resolve(url);
      }
    });

    server.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`O servidor encerrou com código ${code}:\n${output}`));
    });
  });
}
