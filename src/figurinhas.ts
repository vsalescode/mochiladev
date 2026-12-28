import { beneficios, programas, site, type IdBeneficio } from "./dados";
import type { Beneficio, Programa } from "./tipos";

/** Benefício pronto para mostrar: com número e com as regras herdadas do programa. */
export type Figurinha = Beneficio & Programa & { id: IdBeneficio; numero: string };

/**
 * Link da oferta no Pack. Com o código de resgate, quem já tem o Pack vai direto para a empresa;
 * quem não tem é mandado pelo GitHub à página do Pack, e a âncora leva até a oferta certa.
 */
function linkDaOferta(pack: string, { oferta, resgate }: Beneficio): string {
  return `${pack}${resgate ? `/redeem/${resgate}` : ""}${oferta ? `#${oferta}` : ""}`;
}

const lista: readonly (Beneficio & { id: IdBeneficio })[] = beneficios;

export const figurinhas: Figurinha[] = lista.map((b, i) => ({
  ...programas[b.programa],
  link: linkDaOferta(programas[b.programa].link, b),
  ...b,
  numero: String(i + 1).padStart(2, "0"),
}));

const porId = new Map(figurinhas.map((f) => [f.id, f]));

export function figurinha(id: IdBeneficio): Figurinha {
  return porId.get(id)!;
}

export const ehBrilhante = (f: Figurinha) => f.id === site.destaque;

export const classeCor = (f: Figurinha) => (ehBrilhante(f) ? "brilhante" : `cat-${f.categoria}`);

/** "Frontend Masters" vira "FM"; "Heroku" vira "He". */
export function monograma(nome: string): string {
  const palavras = nome.replace(/\(.*\)/, "").match(/[\p{L}\d]+/gu) ?? [];
  const [primeira = "", segunda] = palavras.filter((p, i) => i === 0 || /^[\p{Lu}\d]/u.test(p));
  return segunda ? primeira[0] + segunda[0] : primeira.slice(0, 2);
}
