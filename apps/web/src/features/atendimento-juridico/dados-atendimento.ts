import type { ConversaRecente, LinkRodape, SugestaoPergunta } from './tipos';

export const conversasRecentes: ConversaRecente[] = [
  {
    id: 'horas-extras',
    titulo: 'Horas extras nao pagas',
    resumo: 'Trabalho 10h por dia e nao recebo...',
    data: '14:30',
    ativa: true,
  },
  {
    id: 'rescisao-indireta',
    titulo: 'Rescisao indireta',
    resumo: 'Meu patrao nao esta pagando meu...',
    data: 'Ontem',
  },
  {
    id: 'vinculo-pj-clt',
    titulo: 'Vinculo PJ ou CLT',
    resumo: 'Trabalho como PJ, mas tenho chefe...',
    data: 'Ontem',
  },
  {
    id: 'ferias-decimo-terceiro',
    titulo: 'Ferias e 13 salario',
    resumo: 'Tenho direito a ferias sendo PJ?...',
    data: '2 dias atras',
  },
  {
    id: 'adicional-noturno',
    titulo: 'Adicional noturno',
    resumo: 'Trabalho a noite, como funciona?...',
    data: '3 dias atras',
  },
];

export const sugestoesPerguntas: SugestaoPergunta[] = [
  { id: 'horas-extras', texto: 'Tenho direito a horas extras?' },
  { id: 'direitos-rescisao', texto: 'Quais sao meus direitos na rescisao?' },
  { id: 'pj-direitos', texto: 'Trabalho como PJ, tenho direitos?' },
  { id: 'adicional-noturno', texto: 'Como funciona o adicional noturno?' },
  { id: 'gestante-demissao', texto: 'Posso ser demitida gravida?' },
];

export const linksRodape: LinkRodape[] = [
  { id: 'sobre', rotulo: 'Sobre o gov.br', href: '#' },
  { id: 'termos', rotulo: 'Termos de uso', href: '#' },
  { id: 'privacidade', rotulo: 'Privacidade', href: '#' },
  { id: 'acessibilidade', rotulo: 'Acessibilidade', href: '#' },
  { id: 'ajuda', rotulo: 'Ajuda', href: '#', externo: true },
];
