import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { figurinha } from "./figurinhas";
import { arquivoIcs } from "./lembrete";
import { proximoAVencer, textoDoPrazo, vencimento } from "./resgates";

const datacamp = figurinha("datacamp"); // 3 meses

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 28, 23, 30));
});
afterEach(() => vi.useRealTimers());

describe("vencimento", () => {
  it("conta os dias a partir da ativação", () => {
    expect(vencimento(datacamp, { datacamp: "2026-12-28" })).toEqual({ dia: "2027-03-28", faltam: 90, avisar: "2027-03-21" });
  });

  it("usa o último dia quando o mês é mais curto", () => {
    expect(vencimento(datacamp, { datacamp: "2026-11-30" })?.dia).toBe("2027-02-28");
  });

  it("nunca marca o aviso para um dia que já passou", () => {
    expect(vencimento(datacamp, { datacamp: "2026-10-01" })?.avisar).toBe("2026-12-29");
  });

  it("não conta prazo sem ativação nem em benefício sem duração", () => {
    expect(vencimento(datacamp, {})).toBeNull();
    expect(vencimento(figurinha("copilot"), { copilot: "2026-12-28" })).toBeNull();
  });
});

it("escreve o prazo por extenso", () => {
  const texto = (faltam: number) => textoDoPrazo({ dia: "", avisar: "", faltam });
  expect([-1, 0, 1, 12].map(texto)).toEqual(["o prazo acabou", "vence hoje", "falta 1 dia", "faltam 12 dias"]);
});

it("acha o próximo a vencer e ignora os vencidos", () => {
  const resgates = { datacamp: "2026-01-01", heroku: "2026-12-28", interviewcake: "2026-12-28" };
  expect(proximoAVencer(resgates)?.figurinha.id).toBe("interviewcake");
});

it("gera um .ics com linhas de até 75 bytes", async () => {
  const texto = await arquivoIcs(datacamp, vencimento(datacamp, { datacamp: "2026-12-28" })!).text();
  expect(texto).toContain("DTSTART;VALUE=DATE:20270321\r\n");
  for (const linha of texto.split("\r\n")) expect(new TextEncoder().encode(linha).length).toBeLessThanOrEqual(75);
});
