import { IconButton } from '../../../shared/ui';
import { IconeAjuda, IconeMenu, IconeUsuario } from './icones';

type BarraSuperiorProps = {
  aoAbrirMenu: () => void;
};

export function BarraSuperior({ aoAbrirMenu }: BarraSuperiorProps) {
  return (
    <header className="flex h-[72px] items-center justify-between border-b border-border-soft bg-white px-4 sm:px-6 md:px-10 lg:h-[92px]">
      <div className="flex items-center gap-3">
        <IconButton
          ariaLabel="Abrir menu lateral"
          className="h-11 w-11 lg:hidden"
          onClick={aoAbrirMenu}
        >
          <IconeMenu className="h-6 w-6" />
        </IconButton>
        <h1 className="text-xl font-semibold text-text-primary lg:text-2xl">
          Direito AI
        </h1>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <IconButton
          ariaLabel="Ajuda"
          className="h-11 w-11 text-text-secondary"
        >
          <IconeAjuda className="h-7 w-7" />
        </IconButton>
        <IconButton
          ariaLabel="Perfil"
          className="h-11 w-11 text-text-secondary"
        >
          <IconeUsuario className="h-7 w-7" />
        </IconButton>
      </div>
    </header>
  );
}
