import { useEffect, useRef, useState } from "react";
import { menosMovimento } from "../movimento";

const DURACAO = 1100;

/** Número do título: conta de zero até o total ao abrir e, depois, do valor atual até o novo. */
export function Contador({ total }: { total: number }) {
  const [valor, setValor] = useState(total);
  const naTela = useRef(0);

  useEffect(() => {
    if (menosMovimento()) return setValor(total);
    const de = naTela.current;
    let quadro = 0;
    const inicio = performance.now();
    const contar = (agora: number) => {
      const t = Math.min(Math.max((agora - inicio) / DURACAO, 0), 1);
      naTela.current = Math.round(de + (total - de) * (1 - (1 - t) ** 4));
      setValor(naTela.current);
      if (t < 1) quadro = requestAnimationFrame(contar);
    };
    quadro = requestAnimationFrame(contar);
    return () => cancelAnimationFrame(quadro);
  }, [total]);

  return (
    <span className="contador">
      <span className="oculto">{total}</span>
      {/* A cópia invisível reserva o espaço do número final, para o título não pular. */}
      <span className="contador-reserva" aria-hidden="true">
        {total}
      </span>
      <span className="contador-valor" aria-hidden="true">
        {valor}
      </span>
    </span>
  );
}
