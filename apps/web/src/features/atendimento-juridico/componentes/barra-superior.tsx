import { IconButton } from '../../../shared/ui';
import { IconeAjuda, IconeMenu, IconeUsuario } from './icones';

type BarraSuperiorProps = {
  aoAbrirMenu: () => void;
};

export function BarraSuperior({ aoAbrirMenu }: BarraSuperiorProps) {
  return (
    <header className="sticky top-0 z-10 flex min-h-16 items-center justify-between border-b border-border-soft bg-white/95 px-3 backdrop-blur sm:px-6 md:px-8 lg:h-[92px] lg:px-10">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <IconButton
          ariaLabel="Abrir menu lateral"
          className="h-11 w-11 shrink-0 lg:hidden"
          onClick={aoAbrirMenu}
        >
          <IconeMenu className="h-6 w-6" />
        </IconButton>
      </div>

      <h1 className="absolute left-1/2 max-w-[45vw] -translate-x-1/2 truncate text-center text-lg font-semibold text-text-primary sm:text-xl lg:text-2xl">
        Direito AI
      </h1>

      <div className="flex shrink-0 items-center gap-1 sm:gap-3 md:gap-6">
        <IconButton
          ariaLabel="Ajuda"
          className="h-10 w-10 text-text-secondary sm:h-11 sm:w-11"
        >
          <IconeAjuda className="h-6 w-6 sm:h-7 sm:w-7" />
        </IconButton>
        <IconButton
          ariaLabel="Perfil"
          className="h-10 w-10 text-text-secondary sm:h-11 sm:w-11"
        >
          <IconeUsuario className="h-6 w-6 sm:h-7 sm:w-7" />
        </IconButton>
      </div>
    </header>
  );
}
