import { classeCor, monograma, type Figurinha } from "../figurinhas";

/** Figurinha pequena, usada no topo e nos espaços das trilhas. */
export function CartaFigurinha({ figurinha: f }: { figurinha: Figurinha }) {
  return (
    <span className={`figurinha ${classeCor(f)}`}>
      <span className="fig-num">{f.numero}</span>
      <span className="fig-mono" aria-hidden="true">
        {monograma(f.nome)}
      </span>
      <span className="fig-nome">{f.nome}</span>
    </span>
  );
}
