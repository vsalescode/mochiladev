import { perguntas } from "./dados";
import { ehBrilhante, figurinhas, type Figurinha } from "./figurinhas";
import { useGuardado } from "./guardado";
import type { IdCurso, IdIdade } from "./tipos";

/** Respostas da pessoa. O que ainda não foi respondido fica null e não esconde nada. */
export interface Perfil {
  idade: IdIdade | null;
  curso: IdCurso | null;
}

export const SEM_PERFIL: Perfil = { idade: null, curso: null };

const CURSOS_PADRAO: readonly IdCurso[] = ["medio", "tecnico", "superior"];

const conferir = (salvo: Record<string, unknown>): Perfil => ({
  idade: perguntas.idades.find((i) => i.id === salvo.idade)?.id ?? null,
  curso: perguntas.cursos.find((c) => c.id === salvo.curso)?.id ?? null,
});

export const usePerfil = () => useGuardado("mochiladev-perfil", conferir);

/** Verdadeiro quando nada no perfil impede a pessoa de pedir o benefício. */
export function serve(f: Figurinha, { idade, curso }: Perfil): boolean {
  const idadeServe = !f.idade || !idade || f.idade === idade;
  const cursoServe = !curso || (f.cursos ?? CURSOS_PADRAO).includes(curso);
  return idadeServe && cursoServe;
}

/**
 * Máximo de benefícios que a pessoa pode ter por ser estudante. Não conta o próprio Pack,
 * que é a porta de entrada, o que é aberto a todos nem duas versões do mesmo benefício.
 */
export function totalDoPerfil(perfil: Perfil): number {
  const servem = figurinhas.filter((f) => serve(f, perfil) && !ehBrilhante(f) && !f.aberto);
  const ids = new Set<string>(servem.map((f) => f.id));
  return servem.filter((f) => !f.alternativa || !ids.has(f.alternativa)).length;
}

/** "18 ou mais, Faculdade", ou vazio se nada foi respondido. */
export function resumoDoPerfil({ idade, curso }: Perfil): string {
  return [perguntas.idades.find((i) => i.id === idade), perguntas.cursos.find((c) => c.id === curso)]
    .flatMap((r) => (r ? [r.nome] : []))
    .join(", ");
}
