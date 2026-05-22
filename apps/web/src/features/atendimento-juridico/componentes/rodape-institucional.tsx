import { linksRodape } from '../dados-atendimento';
import { IconeCoracao, IconeInformacao } from './icones';

export function RodapeInstitucional() {
  return (
    <footer className="flex min-h-[82px] flex-wrap items-center justify-between gap-5 border-t border-slate-200 bg-white px-6 text-sm text-azul-700 md:px-10">
      <div className="flex items-center gap-4">
        <span>Acesso a informacao</span>
        <IconeInformacao className="h-4 w-4 text-azul-700" />
      </div>

      <nav className="flex flex-wrap items-center gap-6 text-gov-blue">
        {linksRodape.map((link) => (
          <a className="font-medium hover:underline" href={link.href} key={link.id}>
            {link.rotulo}
            {link.externo ? <span aria-hidden="true"> ↗</span> : null}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        Desenvolvido com <IconeCoracao className="h-7 w-7 text-gov-green" /> no Brasil
      </div>
    </footer>
  );
}
