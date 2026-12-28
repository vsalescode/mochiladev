import { ajudaPack } from "../dados";
import { LinkExterno } from "./LinkExterno";

export function AjudaPack() {
  const { links } = ajudaPack;
  return (
    <section className="ajuda" id="ajuda-pack" aria-labelledby="t-ajuda">
      <div>
        <h2 id="t-ajuda">{ajudaPack.titulo}</h2>
        <p className="intro">{ajudaPack.intro}</p>
        <ul className="cuidados">
          {ajudaPack.antes.map((texto) => (
            <li key={texto}>{texto}</li>
          ))}
        </ul>
        <LinkExterno href={links.pedir} texto="Fazer o pedido no GitHub" />
      </div>
      <div>
        <h3>{ajudaPack.tituloRecusa}</h3>
        <div className="recusas">
          {ajudaPack.recusas.map((r) => (
            <details key={r.motivo}>
              <summary>{r.motivo}</summary>
              <p>{r.fazer}</p>
            </details>
          ))}
        </div>
        <div className="acoes">
          <LinkExterno href={links.ajuda} texto="Ajuda oficial (em inglês)" contorno />
          <LinkExterno href={links.suporte} texto="Falar com o suporte" contorno />
        </div>
      </div>
    </section>
  );
}
