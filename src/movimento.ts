import { useLayoutEffect, useRef } from "react";
import { flushSync } from "react-dom";

const SAIDA = "cubic-bezier(.16, 1, .3, 1)";

export const menosMovimento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Troca o conteúdo como quem vira a página do álbum. Sem suporte no navegador, troca direto.
 * Com `barraParada`, as abas ficam no lugar enquanto a página vira por baixo delas.
 */
export function virarPagina(sentido: "frente" | "volta", barraParada: boolean, trocar: () => void, depois: () => void) {
  const aplicar = () => {
    flushSync(trocar);
    depois();
  };
  if (!document.startViewTransition) return aplicar();
  document.documentElement.dataset.vira = sentido;
  document.documentElement.toggleAttribute("data-barra-parada", barraParada);
  const transicao = document.startViewTransition(aplicar);
  // Cliques seguidos interrompem a virada anterior; isso não é erro.
  transicao.ready.catch(() => {});
}

const naTela = (r: DOMRect) => r.bottom > 0 && r.top < innerHeight;

/**
 * Anima os itens de uma lista quando ela muda: quem ficou desliza até o novo lugar
 * e quem entrou é colocado em sequência. Só anima o que está visível.
 */
export function useRedistribuir<T extends HTMLElement>(seletor: string, chave: string) {
  const lista = useRef<T>(null);
  const posicoes = useRef(new Map<string, DOMRect>());
  const chaveAnterior = useRef(chave);

  // Guarda onde cada item estava antes da mudança chegar à tela.
  if (lista.current && chaveAnterior.current !== chave) {
    posicoes.current.clear();
    for (const item of lista.current.querySelectorAll<HTMLElement>(seletor)) {
      const r = item.getBoundingClientRect();
      if (naTela(r)) posicoes.current.set(item.id, r);
    }
  }

  useLayoutEffect(() => {
    if (chaveAnterior.current === chave) return;
    chaveAnterior.current = chave;
    let ordem = 0;
    for (const item of lista.current?.querySelectorAll<HTMLElement>(seletor) ?? []) {
      item.getAnimations().forEach((a) => a.cancel());
      const agora = item.getBoundingClientRect();
      if (!naTela(agora) || !agora.width) continue;
      const antes = posicoes.current.get(item.id);
      if (menosMovimento()) {
        if (!antes) item.animate([{ opacity: 0 }, { opacity: 1 }], 160);
      } else if (antes) {
        const x = antes.left - agora.left;
        const y = antes.top - agora.top;
        if (x || y) item.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }], { duration: 420, easing: SAIDA });
      } else {
        item.animate(
          [
            { transform: "translateY(-28px) rotate(-4deg) scale(1.08)", opacity: 0 },
            { opacity: 1, offset: 0.35 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 420, delay: Math.min(ordem++, 8) * 35, easing: SAIDA, fill: "backwards" },
        );
      }
    }
  }, [chave, seletor]);

  return lista;
}
