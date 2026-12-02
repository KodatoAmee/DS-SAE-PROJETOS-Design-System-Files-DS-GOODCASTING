// Tipagem mínima, local ao módulo: dispensa @types/node e não conflita com a global se ela existir.
// Tipo sem `| undefined` de propósito: a ausência de `process` em tempo de execução é tratada pelo
// try/catch abaixo, e o acesso precisa ficar escrito como `process.env.NODE_ENV`, sem `?.`.
declare const process: { env: { NODE_ENV?: string } };

/**
 * Diz se o código roda em ambiente de desenvolvimento, para avisos só de dev (`console.warn`).
 * Interno: não sai em `src/index.ts`.
 *
 * Por que dois testes:
 * - `import.meta.env.DEV` vale no Storybook do próprio DS. No build da lib o Vite o troca por `false`,
 *   então sozinho ele nunca avisa quem consome.
 * - `process.env.NODE_ENV` o Vite não substitui no modo biblioteca; quem substitui é o bundler de quem
 *   consome (`define` do Vite, DefinePlugin do webpack 5, Next.js). Por isso fica escrito literalmente,
 *   sem `typeof process` e sem `?.`: a guarda `typeof process !== "undefined"` impedia o aviso em
 *   consumidor Vite e webpack 5, que substituem a expressão mas não definem `process` no navegador.
 *   Se nada substituir e `process` não existir, o acesso lança e o try/catch responde `false`.
 */
export function isDevEnv(): boolean {
  if (import.meta.env?.DEV) return true;
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return false;
  }
}
