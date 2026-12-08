import { readFile } from "node:fs/promises";
import path from "node:path";

/** Página de links da bio do Instagram: o HTML pronto que a agência entregou, servido como está. */
export const dynamic = "force-static";

export async function GET() {
  const html = await readFile(path.join(process.cwd(), "src/content/links.html"), "utf8");
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
