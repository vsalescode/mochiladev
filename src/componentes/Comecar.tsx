import { comecar, comecarCursoLivre } from "../dados";
import { figurinha } from "../figurinhas";
import { serve, type Perfil } from "../perfil";
import { LinkExterno } from "./LinkExterno";

export function Comecar({ perfil }: { perfil: Perfil }) {
  const passos = (perfil.curso === "livre" ? comecarCursoLivre : comecar).filter(
    (p) => !p.beneficio || serve(figurinha(p.beneficio), perfil),
  );
  return (
    <section className="comecar" id="comecar" aria-labelledby="t-comecar">
      <h2 id="t-comecar">Por onde começar</h2>
      <ol>
        {passos.map((passo) => {
          const f = passo.beneficio && figurinha(passo.beneficio);
          return (
            <li key={passo.titulo}>
              <div>
                <h3>{passo.titulo}</h3>
                <p>{passo.texto}</p>
                {passo.ajuda && (
                  <p>
                    <a href="#ajuda-pack">{passo.ajuda}</a>
                  </p>
                )}
              </div>
              {f && <LinkExterno href={f.link} texto="Abrir página oficial" sobre={f.nome} />}
              {passo.link && <LinkExterno href={passo.link} texto="Abrir página oficial" sobre={passo.titulo} />}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
