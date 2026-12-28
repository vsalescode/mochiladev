import { trilhas, type IdBeneficio } from "./dados";
import { useGuardado } from "./guardado";
import type { Passo, Trilha } from "./tipos";

export interface Progresso {
  feitos: Record<string, boolean>;
  trilha: string;
  linguagem: string | null;
}

const conferir = (salvo: Record<string, unknown>): Progresso => ({
  feitos: salvo.feitos && typeof salvo.feitos === "object" ? (salvo.feitos as Progresso["feitos"]) : {},
  trilha: trilhas.find((t) => t.id === salvo.trilha)?.id ?? trilhas[0].id,
  linguagem: typeof salvo.linguagem === "string" ? salvo.linguagem : null,
});

/** Progresso das trilhas, guardado no navegador da pessoa. */
export const useProgresso = () => useGuardado("mochiladev", conferir);

export type TrilhaDoSite = Trilha<IdBeneficio>;
export type PassoComChave = Passo<IdBeneficio> & { chave: string };

const acharLinguagem = (trilha: TrilhaDoSite, linguagem: string | null) =>
  trilha.linguagens?.find((l) => l.id === linguagem);

/** Passos da trilha, começando pela linguagem quando há uma. Devolve null se ainda falta escolher. */
export function passosDa(trilha: TrilhaDoSite, linguagem: string | null): PassoComChave[] | null {
  if (!trilha.linguagens) return trilha.passos.map((p) => ({ ...p, chave: `${trilha.id}/${p.id}` }));
  const lingua = acharLinguagem(trilha, linguagem);
  if (!lingua) return null;
  const primeiro = {
    id: "linguagem",
    beneficios: lingua.beneficios,
    fazer: lingua.fazer,
    resultado: trilha.resultadoLinguagem ?? "",
  };
  return [primeiro, ...trilha.passos].map((p) => ({ ...p, chave: `${trilha.id}/${lingua.id}/${p.id}` }));
}

/** "Back-end (Java)" ou só "Front-end". */
export function nomeDa(trilha: TrilhaDoSite, linguagem: string | null): string {
  const lingua = acharLinguagem(trilha, linguagem);
  return lingua ? `${trilha.nome} (${lingua.nome})` : trilha.nome;
}
