import { Icone } from "./Icone";

export function Barra({ noSobre }: { noSobre: boolean }) {
  return (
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
      <a
        className="botao-sobre"
        href="#sobre"
        aria-label="Sobre o MochilaDev"
        title="Sobre o MochilaDev"
        aria-current={noSobre ? "page" : undefined}
      >
        <Icone nome="info" />
      </a>
    </div>
  );
}
