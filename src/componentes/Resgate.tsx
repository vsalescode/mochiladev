import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { baixar } from "../baixar";
import type { Figurinha } from "../figurinhas";
import { arquivoIcs, linkGoogleAgenda } from "../lembrete";
import { formatarDia, hoje, textoDoPrazo, vencimento, type Resgates } from "../resgates";
import { LinkExterno } from "./LinkExterno";

interface Props {
  figurinha: Figurinha;
  resgates: Resgates;
  /** Guarda o dia da ativação; sem dia, desfaz. */
  resgatar: (f: Figurinha, dia?: string) => void;
}

/** Parte do card que marca o benefício como resgatado e mostra quanto falta para vencer. */
export function Resgate({ figurinha: f, resgates, resgatar }: Props) {
  const ativado = resgates[f.id];
  const [dataRuim, setDataRuim] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);

  // O botão clicado some; o foco passa para o que entrou no lugar dele.
  function trocar(dia?: string) {
    flushSync(() => resgatar(f, dia));
    setDataRuim(false);
    caixa.current?.focus({ preventScroll: true });
  }

  if (!ativado) {
    return (
      <div ref={caixa} tabIndex={-1}>
        <button type="button" className="botao contorno" onClick={() => trocar(hoje())}>
          Já resgatei<span className="oculto">: {f.nome}</span>
        </button>
      </div>
    );
  }

  const v = vencimento(f, resgates);
  const campo = `ativado-${f.id}`;
  return (
    <div className="resgate" ref={caixa} tabIndex={-1}>
      {v ? (
        <>
          <p className="resgate-prazo">
            <strong>{textoDoPrazo(v)}</strong>
            <span>
              {f.renova ? "Renove até" : "Vence em"} {formatarDia(v.dia)}
            </span>
          </p>
          <label htmlFor={campo}>Dia em que ativou</label>
          {/* Sem controle do React: ele apagaria a data enquanto a pessoa ainda está digitando. */}
          <input
            id={campo}
            type="date"
            defaultValue={ativado}
            min="2020-01-01"
            max={hoje()}
            aria-invalid={dataRuim}
            aria-describedby={dataRuim ? `${campo}-erro` : undefined}
            onChange={(e) => {
              const { value, validity } = e.target;
              if (value && validity.valid) resgatar(f, value);
              setDataRuim(!validity.valid);
            }}
          />
          {dataRuim && <p id={`${campo}-erro`}>Use uma data de 2020 até hoje.</p>}
          {v.faltam > 0 && (
            <div className="acoes">
              <LinkExterno href={linkGoogleAgenda(f, v)} texto="Lembrar no Google Agenda" sobre={f.nome} contorno />
              <button type="button" className="botao contorno" onClick={() => baixar(arquivoIcs(f, v), `lembrete-${f.id}.ics`)}>
                Outra agenda (.ics)<span className="oculto">: {f.nome}</span>
              </button>
            </div>
          )}
        </>
      ) : (
        <p className="resgate-prazo">
          <strong>Resgatado</strong>
          <span>Sem contagem de prazo. Veja as condições na página oficial.</span>
        </p>
      )}
      <button type="button" className="desfazer" onClick={() => trocar()}>
        Desfazer<span className="oculto"> o resgate de {f.nome}</span>
      </button>
    </div>
  );
}
