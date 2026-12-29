import { apis, sobre } from "../dados";
import { LinkExterno } from "./LinkExterno";

export function Apis() {
  return (
    <>
      <h2>APIs para praticar</h2>
      <p className="intro">Gratuitas e sem chave para uso básico. Cada uma tem um projeto com passo a passo, do arquivo vazio até funcionar. Se nunca usou uma API, comece pela Dog CEO.</p>
      <ul className="apis" id="lista-apis">
        {apis.map((a) => (
          <li key={a.nome}>
            <h3>{a.nome}</h3>
            <dl>
              <div>
                <dt>O que entrega</dt>
                <dd>{a.entrega}</dd>
              </div>
              <div>
                <dt>Ideia de projeto</dt>
                <dd>{a.ideia}</dd>
              </div>
            </dl>
            <div className="acoes">
              <LinkExterno href={`${sobre.repositorio}/blob/main/projetos/${a.guia}`} texto="Como fazer o projeto" sobre={a.nome} />
              <LinkExterno href={a.link} texto="Ver documentação" sobre={a.nome} contorno />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
