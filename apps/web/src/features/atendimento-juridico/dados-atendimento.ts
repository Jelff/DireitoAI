import type { ConversaRecente, LinkRodape, SugestaoPergunta } from './tipos';

export const conversasRecentes: ConversaRecente[] = [
  {
    id: 'horas-extras',
    titulo: 'Horas extras não pagas',
    resumo: 'Trabalho 10h por dia e não recebo...',
    data: '14:30',
    ativa: true,
  },
  {
    id: 'rescisao-indireta',
    titulo: 'Rescisão indireta',
    resumo: 'Meu patrão não está pagando meu...',
    data: 'Ontem',
  },
  {
    id: 'vinculo-pj-clt',
    titulo: 'Vínculo PJ ou CLT',
    resumo: 'Trabalho como PJ, mas tenho chefe...',
    data: 'Ontem',
  },
  {
    id: 'ferias-decimo-terceiro',
    titulo: 'Férias e 13° salário',
    resumo: 'Tenho direito a férias sendo PJ?...',
    data: '2 dias atrás',
  },
  {
    id: 'adicional-noturno',
    titulo: 'Adicional noturno',
    resumo: 'Trabalho à noite, como funciona?...',
    data: '3 dias atrás',
  },
];

export const sugestoesPerguntas: SugestaoPergunta[] = [
  { id: 'horas-extras', texto: 'Tenho direito a horas extras?' },
  { id: 'direitos-rescisao', texto: 'Quais são meus direitos na rescisão?' },
  { id: 'pj-direitos', texto: 'Trabalho como PJ, tenho direitos?' },
  { id: 'adicional-noturno', texto: 'Como funciona o adicional noturno?' },
  { id: 'gestante-demissao', texto: 'Posso ser demitida grávida?' },
];

export const linksRodape: LinkRodape[] = [
  { id: 'sobre', rotulo: 'Sobre o gov.br', href: '#' },
  { id: 'termos', rotulo: 'Termos de uso', href: '#' },
  { id: 'privacidade', rotulo: 'Privacidade', href: '#' },
  { id: 'acessibilidade', rotulo: 'Acessibilidade', href: '#' },
  { id: 'ajuda', rotulo: 'Ajuda', href: '#', externo: true },
];
