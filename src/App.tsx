import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { AjudaPack } from "./componentes/AjudaPack";
import { Apis } from "./componentes/Apis";
import { Barra } from "./componentes/Barra";
import { Beneficios, SEM_FILTRO, type Filtro } from "./componentes/Beneficios";
import { Comecar } from "./componentes/Comecar";
import { Sobre } from "./componentes/Sobre";
import { Topo } from "./componentes/Topo";
import { Trilhas } from "./componentes/Trilhas";
import { site } from "./dados";
import { figurinhas, type Figurinha } from "./figurinhas";
import { virarPagina } from "./movimento";
import { usePerfil } from "./perfil";
import { useResgates } from "./resgates";

const ABAS = [
  { id: "beneficios", nome: "Benefícios" },
  { id: "trilhas", nome: "Trilhas" },
  { id: "apis", nome: "APIs públicas" },
] as const;

const SOBRE = "sobre";

type IdAba = (typeof ABAS)[number]["id"];

/** Aba que um endereço (#...) abre, ou undefined se ele aponta para fora das abas. */
function abaDoEndereco(id: string): IdAba | undefined {
  return id.startsWith("beneficio-") ? "beneficios" : ABAS.find((a) => a.id === id)?.id;
}

/** Filtro que garante que o card de um endereço (#beneficio-id) apareça na lista. */
function filtroDoCard(id: string): Filtro {
  return { ...SEM_FILTRO, aberto: figurinhas.find((f) => `beneficio-${f.id}` === id)?.id };
}

const TITULO = document.title;

/** Sem decodificar: os ids não têm acento, e um endereço malformado (#%) daria erro. */
const lerEndereco = () => location.hash.slice(1);

/** Rola até a parte da página que o endereço indica. */
function rolarAte(id: string, behavior: ScrollBehavior) {
  if (id === SOBRE || !id) {
    scrollTo({ top: 0, behavior });
    if (id) document.getElementById("t-sobre")?.focus({ preventScroll: true });
    return;
  }
  const alvo = document.getElementById(ABAS.some((a) => a.id === id) ? "album" : id);
  alvo?.scrollIntoView({ block: "start", behavior });
  if (id.startsWith("beneficio-")) alvo?.focus({ preventScroll: true });
}

/** Verdadeiro quando a pessoa já está lendo o álbum, e não o topo do site. */
const dentroDoAlbum = () => document.getElementById("album")!.getBoundingClientRect().top < 1;

export function App() {
  const [aba, setAba] = useState<IdAba>(() => abaDoEndereco(lerEndereco()) ?? "beneficios");
  const [filtro, setFiltro] = useState(() => filtroDoCard(lerEndereco()));
  const [perfil, setPerfil] = usePerfil();
  const [resgates, setResgates] = useResgates();
  const abaAtual = useRef(aba);
  const [noSobre, setNoSobre] = useState(() => lerEndereco() === SOBRE);
  const noSobreAtual = useRef(noSobre);
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);
  const pilula = useRef<HTMLSpanElement>(null);

  function ir(id: string) {
    const nova = abaDoEndereco(id);
    if ((id === SOBRE) !== noSobreAtual.current) {
      noSobreAtual.current = id === SOBRE;
      if (nova) abaAtual.current = nova;
      const trocar = () => {
        setNoSobre(id === SOBRE);
        if (nova) setAba(nova);
        if (id.startsWith("beneficio-")) setFiltro(filtroDoCard(id));
      };
      virarPagina(id === SOBRE ? "frente" : "volta", false, trocar, () => rolarAte(id, "instant"));
      return;
    }
    if (!nova || (nova === abaAtual.current && dentroDoAlbum())) {
      if (id.startsWith("beneficio-")) flushSync(() => setFiltro(filtroDoCard(id)));
      rolarAte(id, "auto");
      return;
    }
    const posicao = (aba: IdAba) => ABAS.findIndex((a) => a.id === aba);
    const noAlbum = dentroDoAlbum();
    const volta = noAlbum && posicao(nova) < posicao(abaAtual.current);
    abaAtual.current = nova;
    const trocar = () => {
      setAba(nova);
      if (id.startsWith("beneficio-")) setFiltro(filtroDoCard(id));
    };
    virarPagina(volta ? "volta" : "frente", noAlbum, trocar, () => rolarAte(id, "instant"));
  }

  function resgatar(f: Figurinha, dia?: string) {
    setResgates(({ [f.id]: _, ...outros }) => (dia ? { ...outros, [f.id]: dia } : outros));
  }

  function navegar(id: string) {
    if (id !== lerEndereco()) history.pushState(null, "", `#${id}`);
    ir(id);
  }

  useEffect(() => {
    if (location.hash) rolarAte(lerEndereco(), "instant");
    const aoVoltar = () => ir(lerEndereco());
    addEventListener("popstate", aoVoltar);
    return () => removeEventListener("popstate", aoVoltar);
  }, []);

  useEffect(() => {
    document.title = noSobre ? "Sobre o MochilaDev" : TITULO;
  }, [noSobre]);

  // A marca da aba ativa desliza de um botão para o outro.
  useLayoutEffect(() => {
    const botao = botoes.current[ABAS.findIndex((a) => a.id === aba)];
    if (!botao) return;
    const medir = () => {
      pilula.current?.style.setProperty("translate", `${botao.offsetLeft}px`);
      pilula.current?.style.setProperty("width", `${botao.offsetWidth}px`);
    };
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(botao);
    return () => observador.disconnect();
  }, [aba]);

  function aoClicar(e: MouseEvent) {
    const link = (e.target as Element).closest('a[href^="#"]');
    if (!link || link.classList.contains("pular") || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    navegar(link.getAttribute("href")!.slice(1));
  }

  function aoTeclar(e: KeyboardEvent, i: number) {
    const alvos: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ABAS.length - 1 };
    if (!(e.key in alvos)) return;
    e.preventDefault();
    const nova = (alvos[e.key] + ABAS.length) % ABAS.length;
    botoes.current[nova]?.focus();
    navegar(ABAS[nova].id);
  }

  return (
    <div onClick={aoClicar}>
      <a className="pular" href={noSobre ? "#sobre" : "#album"}>
        Pular para o conteúdo
      </a>
      <header>
        <Barra noSobre={noSobre} />
      </header>
      <main hidden={noSobre}>
        <Topo perfil={perfil} setPerfil={setPerfil} />
        <Comecar perfil={perfil} />
        <AjudaPack />
        <section className="album" id="album" aria-label="Benefícios, trilhas e APIs">
          <div className="abas" role="tablist" aria-label="Conteúdo">
            <span className="pilula" ref={pilula} aria-hidden="true" />
            {ABAS.map((a, i) => (
              <button
                key={a.id}
                ref={(no) => {
                  botoes.current[i] = no;
                }}
                type="button"
                role="tab"
                id={`aba-${a.id}`}
                aria-controls={a.id}
                aria-selected={a.id === aba}
                tabIndex={a.id === aba ? 0 : -1}
                onClick={() => navegar(a.id)}
                onKeyDown={(e) => aoTeclar(e, i)}
              >
                {a.nome}
              </button>
            ))}
          </div>
          <div className="painel" role="tabpanel" id="beneficios" aria-labelledby="aba-beneficios" hidden={aba !== "beneficios"}>
            <Beneficios
              filtro={filtro}
              setFiltro={setFiltro}
              perfil={perfil}
              setPerfil={setPerfil}
              resgates={resgates}
              resgatar={resgatar}
            />
          </div>
          <div className="painel" role="tabpanel" id="trilhas" aria-labelledby="aba-trilhas" hidden={aba !== "trilhas"}>
            <Trilhas perfil={perfil} resgates={resgates} resgatar={resgatar} />
          </div>
          <div className="painel" role="tabpanel" id="apis" aria-labelledby="aba-apis" hidden={aba !== "apis"}>
            <Apis />
          </div>
        </section>
      </main>
      <Sobre aberta={noSobre} />
      <footer className="rodape">
        <p className="marca">MochilaDev</p>
        <p>{site.aviso}</p>
      </footer>
    </div>
  );
}
