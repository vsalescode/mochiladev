export type IdCategoria = "ferramentas" | "nuvem" | "monitoramento" | "cursos" | "produtividade";

export interface Categoria {
  id: IdCategoria;
  nome: string;
}

export interface Programa {
  quem: string;
  precisa: string;
  link: string;
}

export type IdIdade = "13-17" | "18+";
export type IdCurso = "medio" | "tecnico" | "superior" | "livre";

/** Quanto dura um benefício, contado do dia em que a pessoa ativa. */
export type Duracao = { meses: number } | { dias: number };

export interface Beneficio extends Partial<Programa> {
  id: string;
  nome: string;
  categoria: IdCategoria;
  programa: "pack" | "proprio" | "aberto";
  prazo: string;
  oQueE: string;
  ganha: string;
  /** Âncora da oferta na página do Pack. */
  oferta?: string;
  /** Código do link direto de resgate (education.github.com/pack/redeem/...). */
  resgate?: string;
  /** Página com as regras completas, quando existe. */
  regras?: string;
  /** Verdadeiro quando não é exclusivo de estudante. */
  aberto?: boolean;
  /** Id do benefício que este substitui. Os dois não somam no total. */
  alternativa?: string;
  duracao?: Duracao;
  /** Verdadeiro quando dá para renovar depois do prazo. */
  renova?: boolean;
  /** Só quando a oferta tem limite de idade além dos 13 anos do programa. */
  idade?: IdIdade;
  /** Cursos que dão direito. Sem isso, valem médio, técnico e superior. */
  cursos?: readonly IdCurso[];
}

export interface PassoInicial<Id extends string> {
  titulo: string;
  texto: string;
  beneficio?: Id;
  /** Página oficial, quando o passo não é sobre um benefício da lista. */
  link?: string;
  /** Texto do link para a ajuda de aprovação do Pack. */
  ajuda?: string;
}

export interface Passo<Id extends string> {
  id: string;
  beneficios: Id[];
  fazer: string;
  resultado: string;
  /** Motivo de o passo não ser para todos. Passos opcionais não contam para completar a trilha. */
  opcional?: string;
}

export interface Linguagem<Id extends string> {
  id: string;
  nome: string;
  beneficios: Id[];
  fazer: string;
}

export interface Trilha<Id extends string> {
  id: string;
  nome: string;
  resumo: string;
  /** Algo que a pessoa precisa saber antes de começar. */
  aviso?: string;
  passos: Passo<Id>[];
  /** Se existir, a pessoa escolhe a linguagem e ela vira o primeiro passo. */
  linguagens?: Linguagem<Id>[];
  resultadoLinguagem?: string;
}

export interface Api {
  nome: string;
  entrega: string;
  ideia: string;
  /** Arquivo do passo a passo, dentro da pasta projetos/. */
  guia: string;
  link: string;
}
