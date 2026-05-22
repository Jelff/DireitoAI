import { IconeAjuda, IconeEstrela, IconeUsuario } from './icones';

export function BarraSuperior() {
  return (
    <header className="flex h-[92px] items-center justify-between border-b border-slate-200 bg-white px-6 md:px-10">
      <h1 className="text-2xl font-semibold text-azul-950">Direito AI</h1>

      <div className="flex items-center gap-4 md:gap-7">
        <button
          className="hidden h-12 items-center gap-3 rounded-lg border border-blue-400 px-5 text-base font-semibold text-gov-blue transition hover:bg-azul-50 sm:flex"
          type="button"
        >
          <IconeEstrela className="h-6 w-6" />
          Plano Premium
        </button>
        <button aria-label="Ajuda" className="text-azul-800 transition hover:text-gov-blue" type="button">
          <IconeAjuda className="h-8 w-8" />
        </button>
        <button aria-label="Perfil" className="text-azul-800 transition hover:text-gov-blue" type="button">
          <IconeUsuario className="h-8 w-8" />
        </button>
      </div>
    </header>
  );
}
