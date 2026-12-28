import type { PointerEvent } from "react";
import { perguntas, site } from "../dados";
import { figurinha } from "../figurinhas";
import { SEM_PERFIL, totalDoPerfil, type Perfil } from "../perfil";
import { CartaFigurinha } from "./CartaFigurinha";
import { Contador } from "./Contador";
import { Icone } from "./Icone";
import { Opcoes } from "./Opcoes";

/** O brilho metalizado acompanha o cursor. */
function moverBrilho(e: PointerEvent<HTMLAnchorElement>) {
  const area = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--luz", `${Math.round(((e.clientX - area.left) / area.width) * 100)}%`);
}

interface Props {
  perfil: Perfil;
  setPerfil: (p: Perfil) => void;
}

export function Topo({ perfil, setPerfil }: Props) {
  const pack = figurinha(site.destaque);
  const total = totalDoPerfil(perfil);
  const [antes, depois] = (total === 1 ? site.tituloUm : site.titulo).split("{total}");
  return (
    <header className="topo">
      <div className="barra">
        <a className="marca" href="#inicio">
          MochilaDev
        </a>
        <nav aria-label="Principal">
          <a href="#comecar">Por onde começar</a>
          <a href="#beneficios">Benefícios</a>
          <a href="#trilhas">Trilhas</a>
          <a href="#apis">APIs públicas</a>
        </nav>
      </div>

      <div className="abertura" id="inicio">
        <div className="abertura-texto">
          <h1>
            {antes}
            <Contador total={total} />
            {depois}
          </h1>
          <p id="frase">{site.frase}</p>
          <div className="perguntas">
            <Opcoes
              nome="idade"
              pergunta={perguntas.idade}
              opcoes={perguntas.idades}
              escolhida={perfil.idade}
              escolher={(idade) => setPerfil({ ...perfil, idade })}
            />
            <Opcoes
              nome="curso"
              pergunta={perguntas.curso}
              opcoes={perguntas.cursos}
              escolhida={perfil.curso}
              escolher={(curso) => setPerfil({ ...perfil, curso })}
            />
            {(perfil.idade || perfil.curso) && (
              <button type="button" className="desfazer" onClick={() => setPerfil(SEM_PERFIL)}>
                Limpar respostas
              </button>
            )}
          </div>
          <div className="acoes">
            <a className="botao" href="#beneficios">
              Ver benefícios
            </a>
            <a className="botao contorno" href="#trilhas">
              Escolher trilha
            </a>
          </div>
        </div>
        <div className="vaga-brilhante">
          <a className="carta-brilhante" href={pack.link} target="_blank" rel="noopener" onPointerMove={moverBrilho}>
            <span className="brilho">
              <span className="fig-num" aria-hidden="true">
                {pack.numero}
              </span>
              <strong>{pack.nome}</strong>
              <span className="pedir">
                Pedir o Pack
                <span className="oculto"> (abre em nova aba)</span>
                <Icone nome="fora" />
              </span>
            </span>
          </a>
        </div>
      </div>

      <ul className="fileira" aria-label="Alguns benefícios">
        {site.fileira.map((id) => (
          <li key={id}>
            <a href={`#beneficio-${id}`}>
              <CartaFigurinha figurinha={figurinha(id)} />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
