import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { escolhaTrilha, trilhas } from "../dados";
import { figurinha, type Figurinha } from "../figurinhas";
import { serve, type Perfil } from "../perfil";
import { nomeDa, passosDa, useProgresso, type PassoComChave, type TrilhaDoSite } from "../progresso";
import { hoje, textoDoPrazo, vencimento, type Resgates } from "../resgates";
import { CartaFigurinha } from "./CartaFigurinha";
import { Icone } from "./Icone";
import { Opcoes } from "./Opcoes";
import { TrilhaCompleta } from "./TrilhaCompleta";

const [primeira, ...areas] = trilhas;

interface PropsBeneficios {
  perfil: Perfil;
  resgates: Resgates;
  resgatar: (f: Figurinha, dia?: string) => void;
}

export function Trilhas(beneficios: PropsBeneficios) {
  const topo = useRef<HTMLDivElement>(null);
  const [progresso, setProgresso] = useProgresso();
  const [acabouDeMarcar, setAcabouDeMarcar] = useState(false);
  // Só anima a entrada dos passos quando a pessoa troca de trilha ou linguagem.
  const [trocou, setTrocou] = useState(false);
  const trilha = trilhas.find((t) => t.id === progresso.trilha)!;
  const passos = passosDa(trilha, progresso.linguagem);
  const concluidos = passos?.filter((p) => progresso.feitos[p.chave]) ?? [];
  const obrigatorios = passos?.filter((p) => !p.opcional) ?? [];
  const feitos = concluidos.filter((p) => !p.opcional).length;
  const completa = passos !== null && feitos === obrigatorios.length;
  const nome = nomeDa(trilha, progresso.linguagem);

  function escolher(mudanca: { trilha?: string; linguagem?: string }) {
    setAcabouDeMarcar(false);
    setTrocou(true);
    setProgresso((p) => ({ ...p, ...mudanca }));
  }

  function escolherTrilha(id: string) {
    flushSync(() => escolher({ trilha: id }));
    // No celular a trilha fica abaixo das opções; leva a pessoa até ela.
    const titulo = topo.current;
    if (titulo && titulo.getBoundingClientRect().bottom > innerHeight * 0.75) titulo.scrollIntoView();
  }

  const opcao = (t: TrilhaDoSite) => (
    <button
      key={t.id}
      type="button"
      className="trilha-opcao"
      data-trilha={t.id}
      aria-pressed={t.id === trilha.id}
      onClick={() => escolherTrilha(t.id)}
    >
      <strong>{t.nome}</strong>
      <span>{t.resumo}</span>
    </button>
  );

  function marcar(chave: string, feito: boolean) {
    setAcabouDeMarcar(feito);
    setProgresso((p) => ({ ...p, feitos: { ...p.feitos, [chave]: feito } }));
  }

  return (
    <>
      <h2 className="oculto">Trilhas</h2>
      <div className="escolha-inicio" role="group" aria-labelledby="t-inicio">
        <h3 id="t-inicio">{escolhaTrilha.inicio}</h3>
        {opcao(primeira)}
      </div>
      <div role="group" aria-labelledby="t-areas">
        <h3 id="t-areas">{escolhaTrilha.areas}</h3>
        <p className="intro">{escolhaTrilha.duvida}</p>
        <div className="escolha">{areas.map(opcao)}</div>
      </div>

      <div ref={topo} className={trocou ? "trilha-topo trocou" : "trilha-topo"}>
        <h3 key={trilha.id}>{trilha.nome}</h3>
        <p id="progresso" role="status">
          {passos && `${feitos} de ${obrigatorios.length} passos concluídos`}
        </p>
      </div>

      {trilha.aviso && <p className="intro aviso">{trilha.aviso}</p>}

      {trilha.linguagens && (
        <Opcoes
          nome="linguagem"
          pergunta="Qual linguagem você quer aprender?"
          opcoes={trilha.linguagens}
          escolhida={progresso.linguagem}
          escolher={(linguagem) => escolher({ linguagem })}
        />
      )}

      {passos ? (
        <ol key={nome} className={trocou ? "passos trocou" : "passos"}>
          {passos.map((p) => (
            <ItemPasso key={p.chave} passo={p} feito={Boolean(progresso.feitos[p.chave])} marcar={marcar} {...beneficios} />
          ))}
        </ol>
      ) : (
        <p className="intro">Escolha uma linguagem para ver os passos.</p>
      )}

      {completa && (
        <TrilhaCompleta key={`${nome}/${concluidos.length}`} nome={nome} arquivo={trilha.id} passos={concluidos} rolar={acabouDeMarcar} />
      )}
    </>
  );
}

interface PropsPasso extends PropsBeneficios {
  passo: PassoComChave;
  feito: boolean;
  marcar: (chave: string, feito: boolean) => void;
}

function ItemPasso({ passo, feito, marcar, ...beneficios }: PropsPasso) {
  // Só anima quando a pessoa marca, não ao abrir a página com passos já feitos.
  const [colando, setColando] = useState(false);
  const itens = passo.beneficios.map(figurinha);

  return (
    <li className={[feito && "feito", feito && colando && "colando"].filter(Boolean).join(" ")}>
      <div className="passo-texto">
        <h4>{passo.fazer}</h4>
        {passo.opcional && <p className="opcional">Opcional: {passo.opcional}.</p>}
        <dl>
          <div>
            <dt>{itens.length > 1 ? "Benefícios" : "Benefício"}</dt>
            <dd>
              <ul className="resgates">
                {itens.map((f) => (
                  <ItemBeneficio key={f.id} figurinha={f} {...beneficios} />
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt>Resultado</dt>
            <dd>{passo.resultado}</dd>
          </div>
        </dl>
        <label className="concluir">
          <input
            type="checkbox"
            checked={feito}
            onChange={(e) => {
              setColando(e.target.checked);
              marcar(passo.chave, e.target.checked);
            }}
          />
          Concluí este passo
        </label>
      </div>
      <div className="vagas" aria-hidden="true">
        {itens.map((f) => (
          <span key={f.id} className="vaga">
            <span className="vaga-num">{f.numero}</span>
            <CartaFigurinha figurinha={f} />
          </span>
        ))}
      </div>
    </li>
  );
}

function ItemBeneficio({ figurinha: f, perfil, resgates, resgatar }: PropsBeneficios & { figurinha: Figurinha }) {
  const resgatado = Boolean(resgates[f.id]);
  const podePegar = serve(f, perfil);
  const v = vencimento(f, resgates);

  return (
    <li>
      <a href={`#beneficio-${f.id}`}>{f.nome}</a>
      {resgatado ? (
        <span>{v ? `Resgatado, ${textoDoPrazo(v)}` : "Resgatado"}</span>
      ) : (
        <span>{podePegar ? f.prazo : "Não serve para a sua idade ou o seu curso"}</span>
      )}
      {(podePegar || resgatado) && (
        <button type="button" className="desfazer" onClick={() => resgatar(f, resgatado ? undefined : hoje())}>
          {resgatado ? "Desfazer" : "Já resgatei"}
          <span className="oculto">: {f.nome}</span>
        </button>
      )}
      {podePegar && !resgatado && (
        <a className="resgatar" href={f.link} target="_blank" rel="noopener">
          Resgatar
          <span className="oculto">: {f.nome} (abre em nova aba)</span>
          <Icone nome="fora" />
        </a>
      )}
    </li>
  );
}
