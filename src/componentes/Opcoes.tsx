interface Props<Id extends string> {
  /** Nome do grupo de rádios, único na página. */
  nome: string;
  pergunta: string;
  opcoes: readonly { id: Id; nome: string }[];
  escolhida: string | null;
  escolher: (id: Id) => void;
}

/** Pergunta de uma resposta só, com as opções em pílulas. */
export function Opcoes<Id extends string>({ nome, pergunta, opcoes, escolhida, escolher }: Props<Id>) {
  return (
    <fieldset className="opcoes">
      <legend>{pergunta}</legend>
      {opcoes.map((o) => (
        <label key={o.id} className="chip">
          <input type="radio" name={nome} checked={o.id === escolhida} onChange={() => escolher(o.id)} />
          {o.nome}
        </label>
      ))}
    </fieldset>
  );
}
