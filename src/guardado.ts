import { useEffect, useState } from "react";

/** Lê um objeto do navegador. Devolve {} se não houver nada ou se o armazenamento estiver bloqueado. */
function lerObjeto(chave: string): Record<string, unknown> {
  try {
    const salvo: unknown = JSON.parse(localStorage.getItem(chave) ?? "null");
    return salvo && typeof salvo === "object" ? (salvo as Record<string, unknown>) : {};
  } catch {
    return {}; // o site funciona, só não lembra
  }
}

/**
 * Estado guardado no navegador da pessoa. `conferir` recebe o que estava salvo, que pode estar
 * incompleto ou estragado, e devolve um valor válido.
 */
export function useGuardado<T>(chave: string, conferir: (salvo: Record<string, unknown>) => T) {
  const [valor, setValor] = useState(() => conferir(lerObjeto(chave)));

  useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch {
      // idem
    }
  }, [chave, valor]);

  // Com o site aberto em duas abas do navegador, uma acompanha a outra em vez de apagar o que ela salvou.
  useEffect(() => {
    const aoMudar = (e: StorageEvent) => {
      if (e.key === chave) setValor(conferir(lerObjeto(chave)));
    };
    addEventListener("storage", aoMudar);
    return () => removeEventListener("storage", aoMudar);
  }, [chave, conferir]);

  return [valor, setValor] as const;
}
