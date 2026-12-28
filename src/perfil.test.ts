import { describe, expect, it } from "vitest";
import { figurinha } from "./figurinhas";
import { SEM_PERFIL, serve, totalDoPerfil } from "./perfil";

describe("perfil", () => {
  it("mostra tudo para quem ainda não respondeu", () => {
    expect(serve(figurinha("azure"), SEM_PERFIL)).toBe(true);
    expect(serve(figurinha("azure-13-17"), SEM_PERFIL)).toBe(true);
  });

  it("separa as duas versões do Azure pela idade", () => {
    const menor = { idade: "13-17", curso: null } as const;
    const maior = { idade: "18+", curso: null } as const;
    expect([serve(figurinha("azure"), menor), serve(figurinha("azure-13-17"), menor)]).toEqual([false, true]);
    expect([serve(figurinha("azure"), maior), serve(figurinha("azure-13-17"), maior)]).toEqual([true, false]);
  });

  it("não conta as duas versões do Azure no total", () => {
    expect(totalDoPerfil(SEM_PERFIL)).toBe(totalDoPerfil({ idade: "18+", curso: "superior" }));
  });

  it("deixa o Student Rewards só para o ensino superior", () => {
    expect(serve(figurinha("aws-student-rewards"), { idade: "18+", curso: "tecnico" })).toBe(false);
  });

  it("não oferece o Pack para curso livre", () => {
    const livre = { idade: "18+", curso: "livre" } as const;
    expect(serve(figurinha("student-pack"), livre)).toBe(false);
    expect(serve(figurinha("aws-educate"), livre)).toBe(true);
  });
});
