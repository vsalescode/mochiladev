import { Icone } from "./Icone";

interface Props {
  href: string;
  texto: string;
  /** Nome do item, lido só por leitores de tela, para diferenciar links iguais. */
  sobre?: string;
  contorno?: boolean;
}

export function LinkExterno({ href, texto, sobre, contorno }: Props) {
  return (
    <a className={contorno ? "botao contorno" : "botao"} href={href} target="_blank" rel="noopener">
      {texto}
      <span className="oculto">{sobre ? `: ${sobre}` : ""} (abre em nova aba)</span>
      <Icone nome="fora" />
    </a>
  );
}
