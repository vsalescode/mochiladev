import type { Figurinha } from "./figurinhas";
import { formatarDia, type Vencimento } from "./resgates";

const semTracos = (dia: string) => dia.replaceAll("-", "");

function diaSeguinte(dia: string): string {
  const data = new Date(`${dia}T00:00:00Z`);
  data.setUTCDate(data.getUTCDate() + 1);
  return data.toISOString().slice(0, 10);
}

const titulo = (f: Figurinha, v: Vencimento) => `${f.nome}: ${f.renova ? "renovar até" : "vence em"} ${formatarDia(v.dia)}`;
const detalhes = (f: Figurinha) => `Lembrete do MochilaDev. Página do benefício: ${f.link}`;

/** Abre o Google Agenda com o lembrete preenchido. Nada é enviado antes do clique. */
export function linkGoogleAgenda(f: Figurinha, v: Vencimento): string {
  const dados = new URLSearchParams({
    action: "TEMPLATE",
    text: titulo(f, v),
    dates: `${semTracos(v.avisar)}/${semTracos(diaSeguinte(v.avisar))}`,
    details: detalhes(f),
  });
  return `https://calendar.google.com/calendar/render?${dados}`;
}

/** O formato .ics reserva vírgula, ponto e vírgula e barra invertida. */
const escapar = (t: string) => t.replace(/[\\,;]/g, "\\$&");

/** Cada linha do .ics pode ter até 75 bytes; o resto continua na linha de baixo, depois de um espaço. */
const dobrar = (linha: string) => linha.match(/.{1,36}/gu)!.join("\r\n ");

/** Arquivo de agenda, aceito pelo calendário do iPhone, do Outlook e outros. */
export function arquivoIcs(f: Figurinha, v: Vencimento): Blob {
  const agora = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  const linhas = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MochilaDev//PT-BR",
    "BEGIN:VEVENT",
    `UID:${f.id}-${v.dia}@mochiladev`,
    `DTSTAMP:${agora}`,
    `DTSTART;VALUE=DATE:${semTracos(v.avisar)}`,
    `DTEND;VALUE=DATE:${semTracos(diaSeguinte(v.avisar))}`,
    `SUMMARY:${escapar(titulo(f, v))}`,
    `DESCRIPTION:${escapar(detalhes(f))}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapar(titulo(f, v))}`,
    "TRIGGER:PT9H",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return new Blob([linhas.map((l) => `${dobrar(l)}\r\n`).join("")], { type: "text/calendar;charset=utf-8" });
}
