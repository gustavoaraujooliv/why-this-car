import { readFileSync, writeFileSync } from "node:fs";

const raw = readFileSync(new URL("../.env", import.meta.url), "utf8").replace(/^\uFEFF/, "");
const line = raw.split(/\r?\n/).find((entry) => entry.trim().startsWith("OPENAI_API_KEY="));
const value = line?.slice("OPENAI_API_KEY=".length).trim().replace(/^['"]|['"]$/g, "") ?? "";

if (!value) {
  console.error("Defina OPENAI_API_KEY no arquivo .env na raiz do projeto.");
  process.exit(1);
}

const output = `export const environment = {\n  openAiApiKey: ${JSON.stringify(value)},\n};\n`;
writeFileSync(new URL("../src/environments/environment.development.ts", import.meta.url), output);
console.log("Chave local aplicada em environment.development.ts");
