export type ConversaRecente = {
  id: string;
  titulo: string;
  resumo: string;
  data: string;
  ativa?: boolean;
};

export type SugestaoPergunta = {
  id: string;
  texto: string;
};

export type LinkRodape = {
  id: string;
  rotulo: string;
  href: string;
  externo?: boolean;
};
