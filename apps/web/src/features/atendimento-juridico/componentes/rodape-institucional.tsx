import { linksRodape } from '../dados-atendimento';
import { IconeCoracao, IconeInformacao, IconeSetaExterna } from './icones';

export function RodapeInstitucional() {
  return (
    <footer className="flex min-h-[82px] flex-col items-start justify-between gap-5 border-t border-border-soft bg-white px-4 py-5 text-sm text-text-secondary sm:px-6 md:px-10 lg:flex-row lg:items-center lg:py-0">
      <div className="flex items-center gap-4">
        <span>Acesso à informação</span>
        <IconeInformacao className="h-4 w-4 text-text-secondary" />
      </div>

      <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-action">
        {linksRodape.map((link) => (
          <a className="inline-flex items-center gap-1 font-medium hover:underline" href={link.href} key={link.id}>
            {link.rotulo}
            {link.externo ? <IconeSetaExterna className="h-4 w-4" /> : null}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        Desenvolvido com <IconeCoracao className="h-7 w-7 text-gov-green" /> no Brasil
      </div>
    </footer>
  );
}
