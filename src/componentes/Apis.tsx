import { apis } from "../dados";
import { LinkExterno } from "./LinkExterno";

export function Apis() {
  return (
    <>
      <h2>APIs para praticar</h2>
      <p className="intro">Gratuitas e sem chave para uso básico. Escolha uma e crie um projeto com ela.</p>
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
            <LinkExterno href={a.link} texto="Ver documentação" sobre={a.nome} contorno />
          </li>
        ))}
      </ul>
    </>
  );
}
