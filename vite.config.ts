import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const TITULO = "MochilaDev: benefícios gratuitos para quem estuda programação";
const DESCRICAO = "Veja o que a sua matrícula libera de graça pela sua idade e curso, saiba quando cada prazo acaba e siga uma trilha de estudo para usar os benefícios.";

/**
 * Tags que montam a prévia do link no WhatsApp e no LinkedIn. Elas exigem o endereço completo da
 * imagem, então só entram quando o endereço do site é conhecido.
 */
function previaDoLink(endereco: string | undefined): Plugin {
  const propriedades: Record<string, string> = {
    "og:type": "website",
    "og:locale": "pt_BR",
    "og:site_name": "MochilaDev",
    "og:title": TITULO,
    "og:description": DESCRICAO,
    "og:url": `${endereco}/`,
    "og:image": `${endereco}/capa.png`,
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": "Álbum de figurinhas do MochilaDev com benefícios para estudantes.",
  };
  const tags: HtmlTagDescriptor[] = Object.entries(propriedades).map(([property, content]) => ({
    tag: "meta",
    attrs: { property, content },
  }));
  tags.push({ tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } });
  return { name: "previa-do-link", transformIndexHtml: () => (endereco ? tags : []) };
}

export default defineConfig(({ mode }) => {
  // SITE_URL é o endereço final do site. No Cloudflare Pages, CF_PAGES_URL serve de reserva.
  const { SITE_URL, CF_PAGES_URL } = loadEnv(mode, process.cwd(), ["SITE_URL", "CF_PAGES_URL"]);
  const endereco = (SITE_URL || CF_PAGES_URL)?.replace(/\/+$/, "");
  return {
    // viteSingleFile junta tudo em dist/index.html, que abre com duplo clique.
    plugins: [react(), previaDoLink(endereco), viteSingleFile()],
  };
});
