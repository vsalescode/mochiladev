import { sobre } from "../dados";
import { LinkExterno } from "./LinkExterno";

/** Página sobre o projeto e quem o fez. */
export function Sobre({ aberta }: { aberta: boolean }) {
  const { autor } = sobre;
  return (
    <main className="sobre" id="sobre" hidden={!aberta}>
      <h1 id="t-sobre" tabIndex={-1}>
        {sobre.titulo}
      </h1>
      <p className="sobre-resumo">{sobre.resumo}</p>
      <LinkExterno href={sobre.repositorio} texto="Ver o código no GitHub" />

      <section aria-labelledby="t-motivo">
        <h2 id="t-motivo">Por que eu fiz</h2>
        <div className="sobre-texto">
          {sobre.motivo.map((texto) => (
            <p key={texto}>{texto}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="t-como">
        <h2 id="t-como">Como foi feito</h2>
        <dl className="sobre-como">
          {sobre.comoFoiFeito.map((parte) => (
            <div key={parte.termo}>
              <dt>{parte.termo}</dt>
              <dd>{parte.texto}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="t-quem">
        <div>
          <h2 id="t-quem">Quem fez</h2>
          <span className="figurinha cat-monitoramento sobre-figurinha" aria-hidden="true">
            <span className="fig-num">JV</span>
            <span className="fig-nome">João Victor</span>
          </span>
        </div>
        <div className="sobre-texto">
          <h3>{autor.nome}</h3>
          <p className="sobre-papel">{autor.papel}</p>
          <p>{autor.bio}</p>
          <div className="acoes">
            {autor.contato.map((c) => (
              <LinkExterno key={c.nome} href={c.link} texto={c.nome} contorno />
            ))}
          </div>
          <h3>Outros projetos</h3>
          <ul className="sobre-projetos">
            {autor.projetos.map((p) => (
              <li key={p.nome}>
                <a href={p.link} target="_blank" rel="noopener">
                  {p.nome}
                  <span className="oculto"> (abre em nova aba)</span>
                </a>
                <p>{p.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
