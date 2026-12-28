const DESENHOS = {
  fora: "M8 6h10v10M18 6 6 18",
  busca: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Zm-1.5 5 5 5",
  baixar: "M12 4v11m-5-5 5 5 5-5M5 20h14",
  feito: "m5 12.5 4.5 4.5L19 7.5",
  info: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-1v5.5M12 7v.5",
  copiar: "M9 9h11v11H9zM5 15H4V4h11v1",
};

export function Icone({ nome }: { nome: keyof typeof DESENHOS }) {
  return (
    <svg className="icone" viewBox="0 0 24 24" aria-hidden="true">
      <path d={DESENHOS[nome]} />
    </svg>
  );
}
