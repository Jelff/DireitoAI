import { linksRodape } from '../dados-atendimento';
import { IconeCoracao, IconeInformacao, IconeSetaExterna } from './icones';

export function RodapeInstitucional() {
  return (
    <footer className="flex flex-col items-start justify-between gap-4 border-t border-border-soft bg-white px-4 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-sm text-text-secondary sm:px-6 md:px-8 lg:min-h-[82px] lg:flex-row lg:items-center lg:px-10 lg:py-0">
      <div className="flex items-center gap-3">
        <span>Acesso à informação</span>
        <IconeInformacao className="h-4 w-4 text-text-secondary" />
      </div>

      <nav className="grid w-full grid-cols-1 gap-3 text-action min-[420px]:grid-cols-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
        {linksRodape.map((link) => (
          <a
            className="inline-flex items-center gap-1 font-medium hover:underline"
            href={link.href}
            key={link.id}
          >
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
