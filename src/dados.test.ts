import { describe, expect, it } from "vitest";
import { ajudaPack, apis, comecar, comecarCursoLivre, sobre, trilhas } from "./dados";
import { figurinhas } from "./figurinhas";

const repetidos = (lista: string[]) => lista.filter((item, i) => lista.indexOf(item) !== i);

describe("dados", () => {
  it("não repete id de benefício", () => {
    expect(repetidos(figurinhas.map((f) => f.id))).toEqual([]);
  });

  it("leva cada benefício a uma página diferente", () => {
    expect(repetidos(figurinhas.map((f) => f.link))).toEqual([]);
  });

  it("usa só links https", () => {
    const passos = [...comecar, ...comecarCursoLivre].flatMap((p) => p.link ?? []);
    const doAutor = [...sobre.autor.projetos, ...sobre.autor.contato].map((l) => l.link);
    const beneficios = figurinhas.flatMap((f) => [f.link, ...(f.regras ? [f.regras] : [])]);
    const links = [...beneficios, ...apis.map((a) => a.link), ...passos, ...Object.values(ajudaPack.links), sobre.repositorio, ...doAutor];
    expect(links.filter((l) => new URL(l).protocol !== "https:")).toEqual([]);
  });

  it("leva cada API a um guia que existe", () => {
    const guias = Object.keys(import.meta.glob("../projetos/*.md")).map((caminho) => caminho.replace("../projetos/", "")).filter((nome) => nome !== "README.md");
    expect(apis.map((a) => a.guia).sort()).toEqual(guias.sort());
  });

  it("não repete trilha nem passo dentro da trilha", () => {
    expect(repetidos(trilhas.map((t) => t.id))).toEqual([]);
    for (const t of trilhas) expect(repetidos(t.passos.map((p) => p.id))).toEqual([]);
  });

  it("só troca um benefício por outro que existe", () => {
    const ids = figurinhas.map((f) => f.id as string);
    expect(figurinhas.filter((f) => f.alternativa && !ids.includes(f.alternativa))).toEqual([]);
  });
});
