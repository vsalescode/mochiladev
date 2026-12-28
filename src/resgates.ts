import type { IdBeneficio } from "./dados";
import { figurinhas, type Figurinha } from "./figurinhas";
import { useGuardado } from "./guardado";
import type { Duracao } from "./tipos";

/** Dia em que cada benefício foi ativado, no formato do campo de data (2026-12-28). */
export type Resgates = Partial<Record<IdBeneficio, string>>;

const DIA = 24 * 60 * 60 * 1000;
const AVISAR_ANTES = 7;

/** Datas são sempre meia-noite em UTC, para o horário de verão não mudar a conta de dias. */
const lerDia = (dia: string) => new Date(`${dia}T00:00:00Z`);
const escreverDia = (data: Date) => data.toISOString().slice(0, 10);
const somarDias = (data: Date, dias: number) => new Date(data.getTime() + dias * DIA);

const ehDia = (v: unknown): v is string =>
  typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(lerDia(v).getTime());

const conferir = (salvo: Record<string, unknown>): Resgates =>
  Object.fromEntries(figurinhas.flatMap((f) => (ehDia(salvo[f.id]) ? [[f.id, salvo[f.id]]] : [])));

export const useResgates = () => useGuardado("mochiladev-resgates", conferir);

/** Hoje, no fuso da pessoa. */
export function hoje(): string {
  const agora = new Date();
  return escreverDia(new Date(Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate())));
}

export const formatarDia = (dia: string) => lerDia(dia).toLocaleDateString("pt-BR", { timeZone: "UTC" });

function somar(inicio: Date, duracao: Duracao): Date {
  if ("dias" in duracao) return somarDias(inicio, duracao.dias);
  const [ano, mes] = [inicio.getUTCFullYear(), inicio.getUTCMonth() + duracao.meses];
  // 31 de janeiro mais 1 mês é o último dia de fevereiro, não 3 de março.
  const ultimoDia = new Date(Date.UTC(ano, mes + 1, 0)).getUTCDate();
  return new Date(Date.UTC(ano, mes, Math.min(inicio.getUTCDate(), ultimoDia)));
}

export interface Vencimento {
  dia: string;
  /** Negativo quando já passou. */
  faltam: number;
  /** Dia bom para avisar: uma semana antes, ou um dia antes nos prazos curtos. Nunca no passado. */
  avisar: string;
}

/** Quando o benefício vence, ou null se ele não foi ativado ou não tem prazo contado em dias. */
export function vencimento(f: Figurinha, resgates: Resgates): Vencimento | null {
  const ativado = resgates[f.id];
  if (!ativado || !f.duracao) return null;
  const fim = somar(lerDia(ativado), f.duracao);
  const antecedencia = "dias" in f.duracao ? 1 : AVISAR_ANTES;
  const amanha = escreverDia(somarDias(lerDia(hoje()), 1));
  const ideal = escreverDia(somarDias(fim, -antecedencia));
  return {
    dia: escreverDia(fim),
    faltam: Math.round((fim.getTime() - lerDia(hoje()).getTime()) / DIA),
    avisar: ideal > amanha ? ideal : amanha,
  };
}

/** "faltam 12 dias", "vence hoje" ou "o prazo acabou". */
export function textoDoPrazo({ faltam }: Vencimento): string {
  if (faltam < 0) return "o prazo acabou";
  if (faltam === 0) return "vence hoje";
  return faltam === 1 ? "falta 1 dia" : `faltam ${faltam} dias`;
}

/** O benefício ativado que vence primeiro, entre os que ainda valem. */
export function proximoAVencer(resgates: Resgates) {
  return figurinhas
    .flatMap((f) => {
      const v = vencimento(f, resgates);
      return v && v.faltam >= 0 ? [{ figurinha: f, vencimento: v }] : [];
    })
    .sort((a, b) => a.vencimento.faltam - b.vencimento.faltam)[0];
}
