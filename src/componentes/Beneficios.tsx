import { useRef, useState } from "react";
import { categorias, site, type IdBeneficio } from "../dados";
import { classeCor, ehBrilhante, figurinhas, monograma, type Figurinha } from "../figurinhas";
import { useRedistribuir } from "../movimento";
import { resumoDoPerfil, SEM_PERFIL, serve, type Perfil } from "../perfil";
import { proximoAVencer, textoDoPrazo, type Resgates } from "../resgates";
import type { IdCategoria } from "../tipos";
import { Icone } from "./Icone";
import { LinkExterno } from "./LinkExterno";
import { Resgate } from "./Resgate";

export interface Filtro {
  categoria: IdCategoria | "";
  texto: string;
  /** Mostra só o que a pessoa já resgatou. */
  resgatados: boolean;
  /** Card aberto por um link: aparece mesmo que não sirva para o perfil. */
  aberto?: IdBeneficio;
}

export const SEM_FILTRO: Filtro = { categoria: "", texto: "", resgatados: false };

/** Tira acentos e maiúsculas para comparar textos. */
const simples = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

interface Props {
  filtro: Filtro;
  setFiltro: (f: Filtro) => void;
  perfil: Perfil;
  setPerfil: (p: Perfil) => void;
  resgates: Resgates;
  resgatar: (f: Figurinha, dia?: string) => void;
}

export function Beneficios({ filtro, setFiltro, perfil, setPerfil, resgates, resgatar }: Props) {
  const campo = useRef<HTMLInputElement>(null);
  const busca = simples(filtro.texto);
  const lista = useRedistribuir<HTMLDivElement>(
    ".beneficio",
    [filtro.categoria, busca, filtro.resgatados, filtro.aberto, perfil.idade, perfil.curso].join("/"),
  );
  // Um benefício já resgatado nunca some, mesmo que as respostas mudem.
  const doPerfil = figurinhas.filter((f) => serve(f, perfil) || resgates[f.id] || f.id === filtro.aberto);
  const visiveis = doPerfil.filter(
    (f) =>
      (!filtro.categoria || f.categoria === filtro.categoria) &&
      (!filtro.resgatados || resgates[f.id]) &&
      simples(f.nome).includes(busca),
  );
  const total = Object.keys(resgates).length;
  const proximo = proximoAVencer(resgates);
  const resumo = resumoDoPerfil(perfil);
  const filtrar = (mudanca: Partial<Filtro>) => setFiltro({ ...filtro, aberto: undefined, ...mudanca });

  return (
    <>
      <h2 className="oculto">Benefícios</h2>
      <div className="filtros">
        <div className="busca">
          <label htmlFor="busca">Buscar por nome</label>
          <span>
            <Icone nome="busca" />
            <input
              ref={campo}
              type="search"
              id="busca"
              autoComplete="off"
              spellCheck={false}
              value={filtro.texto}
              onChange={(e) => filtrar({ texto: e.target.value })}
            />
          </span>
        </div>
        <div className="categorias" role="group" aria-label="Filtrar por categoria">
          {[{ id: "" as const, nome: "Todos" }, ...categorias].map((c) => (
            <button
              key={c.id}
              type="button"
              className="chip"
              aria-pressed={filtro.categoria === c.id}
              onClick={() => filtrar({ categoria: c.id })}
            >
              {c.nome}
            </button>
          ))}
          {(total > 0 || filtro.resgatados) && (
            <button
              type="button"
              className="chip"
              aria-pressed={filtro.resgatados}
              onClick={() => filtrar({ resgatados: !filtro.resgatados })}
            >
              Já resgatei ({total})
            </button>
          )}
        </div>
      </div>

      <p className="contagem" id="contagem" role="status">
        {visiveis.length === 1 ? "1 figurinha" : `${visiveis.length} figurinhas`}
      </p>

      {resumo && (
        <p className="situacao">
          Só o que serve para você: {resumo}.{" "}
          <button type="button" className="desfazer" onClick={() => setPerfil(SEM_PERFIL)}>
            Mostrar todos
          </button>
        </p>
      )}
      {proximo && (
        <p className="situacao">
          O próximo a vencer é <a href={`#beneficio-${proximo.figurinha.id}`}>{proximo.figurinha.nome}</a>:{" "}
          {textoDoPrazo(proximo.vencimento)}.
        </p>
      )}

      <div id="lista-beneficios" ref={lista}>
        {categorias.map((c) => {
          const daCategoria = visiveis.filter((f) => f.categoria === c.id);
          if (!daCategoria.length) return null;
          return (
            <section key={c.id} aria-labelledby={`cat-${c.id}`}>
              <h3 id={`cat-${c.id}`}>{c.nome}</h3>
              <ul className="cartas">
                {daCategoria.map((f) => (
                  <CartaBeneficio key={f.id} figurinha={f} foraDoPerfil={!serve(f, perfil)} resgates={resgates} resgatar={resgatar} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {!visiveis.length && (
        <div className="vazio">
          <p>
            {filtro.resgatados && !total
              ? "Você ainda não marcou nenhum benefício. Use o botão “Já resgatei” nos cards."
              : "Não achei nenhum benefício. Confira a grafia ou limpe os filtros."}
          </p>
          <button
            type="button"
            className="botao"
            onClick={() => {
              setFiltro(SEM_FILTRO);
              campo.current?.focus();
            }}
          >
            Limpar filtros
          </button>
        </div>
      )}
    </>
  );
}

interface PropsCarta extends Pick<Props, "resgates" | "resgatar"> {
  figurinha: Figurinha;
  foraDoPerfil: boolean;
}

function CartaBeneficio({ figurinha: f, foraDoPerfil, resgates, resgatar }: PropsCarta) {
  // Só anima quando a pessoa marca, não ao abrir a página com benefícios já marcados.
  const [colando, setColando] = useState(false);
  const resgatado = Boolean(resgates[f.id]);
  const classes = ["beneficio", classeCor(f), resgatado && "resgatado", resgatado && colando && "colando"];

  return (
    <li id={`beneficio-${f.id}`} className={classes.filter(Boolean).join(" ")} tabIndex={-1}>
      <div className="placa">
        <span className="fig-num">
          <span className="oculto">Figurinha </span>
          {f.numero}
        </span>
        {!ehBrilhante(f) && (
          <span className="fig-mono" aria-hidden="true">
            {monograma(f.nome)}
          </span>
        )}
        <span className="prazo">{f.prazo}</span>
        {resgatado && (
          <span className="colada">
            <Icone nome="feito" />
            Resgatado
          </span>
        )}
      </div>
      <div className="dados">
        <h4>{f.nome}</h4>
        <p>{f.oQueE}</p>
        {f.aberto && <p className="selo">Gratuito para qualquer pessoa</p>}
        {foraDoPerfil && <p className="selo">Não serve para a sua idade ou o seu curso</p>}
        <dl>
          <div>
            <dt>O que ganha</dt>
            <dd>{f.ganha}</dd>
          </div>
          <div>
            <dt>Quem pode</dt>
            <dd>{f.quem}</dd>
          </div>
          <div>
            <dt>O que precisa</dt>
            <dd>{f.precisa}</dd>
          </div>
        </dl>
        <div className="acoes">
          <LinkExterno href={f.link} texto="Como resgatar" sobre={f.nome} />
          {f.regras && <LinkExterno href={f.regras} texto="Ler as regras" sobre={f.nome} contorno />}
          {f.id === site.destaque && (
            <a className="botao contorno" href="#ajuda-pack">
              Como ser aprovado
            </a>
          )}
        </div>
        <Resgate
          figurinha={f}
          resgates={resgates}
          resgatar={(alvo, dia) => {
            setColando(Boolean(dia) && !resgatado);
            resgatar(alvo, dia);
          }}
        />
      </div>
    </li>
  );
}
