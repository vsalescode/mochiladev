import { useEffect, useRef, useState } from "react";
import { baixar } from "../baixar";
import { compartilhar } from "../dados";
import { figurinha } from "../figurinhas";
import { desenharAlbum } from "../imagemAlbum";
import type { PassoComChave } from "../progresso";
import { Icone } from "./Icone";
import { LinkExterno } from "./LinkExterno";

interface Props {
  nome: string;
  arquivo: string;
  passos: PassoComChave[];
  /** Leva a tela até aqui, quando a pessoa acabou de marcar o último passo. */
  rolar: boolean;
}

/** O endereço só entra no post quando o site está publicado, não ao abrir o arquivo no computador. */
const enderecoDoSite = () => (/^https?:$/.test(location.protocol) ? ` ${location.origin}${location.pathname}` : "");

export function TrilhaCompleta({ nome, arquivo, passos, rolar }: Props) {
  const tela = useRef<HTMLCanvasElement>(null);
  const caixa = useRef<HTMLElement>(null);
  const [aviso, setAviso] = useState("Copiar texto");

  const preencher = (t: string) => t.replace("{trilha}", nome).replace("{resultados}", passos.map((p) => `- ${p.resultado}`).join("\n"));
  const post = preencher(compartilhar.post).replace("{site}", enderecoDoSite());

  useEffect(() => {
    const ids = new Set(passos.flatMap((p) => p.beneficios));
    if (tela.current) void desenharAlbum(tela.current, nome, [...ids].map(figurinha));
    // O componente é recriado (key) quando a trilha muda, então basta desenhar uma vez.
  }, []);

  useEffect(() => {
    if (rolar) caixa.current?.scrollIntoView({ block: "center" });
  }, [rolar]);

  function baixarImagem() {
    tela.current?.toBlob((blob) => {
      if (blob) baixar(blob, `mochiladev-${arquivo}.png`);
    });
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(post);
      setAviso("Texto copiado");
    } catch {
      setAviso("Não deu para copiar. Selecione o texto acima");
    }
  }

  return (
    <section className="completa" ref={caixa} aria-labelledby="t-completa">
      <canvas ref={tela} width={1200} height={1200} role="img" aria-label={`Álbum com as figurinhas da trilha ${nome}`} />
      <div>
        <h3 id="t-completa">{compartilhar.titulo}</h3>
        <p>{preencher(compartilhar.texto)}</p>
        <blockquote>{post}</blockquote>
        <div className="acoes">
          <LinkExterno
            href={`https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(post)}`}
            texto="Compartilhar no LinkedIn"
          />
          <button type="button" className="botao contorno" onClick={baixarImagem}>
            Baixar imagem
            <Icone nome="baixar" />
          </button>
          <button type="button" className="botao contorno" onClick={copiar}>
            <span role="status">{aviso}</span>
            <Icone nome="copiar" />
          </button>
        </div>
        <p className="nota">{compartilhar.ajuda}</p>
      </div>
    </section>
  );
}
