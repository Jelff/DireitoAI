import { IconeMaoLibras } from './icones';

export function AssistenteAcessibilidade() {
  return (
    <button
      aria-label="Abrir assistente de acessibilidade"
      className="fixed bottom-[142px] right-9 z-20 grid h-14 w-14 place-items-center rounded-xl bg-gov-blue text-white shadow-[0_14px_32px_rgba(19,81,216,0.28)] transition hover:bg-azul-800"
      type="button"
    >
      <IconeMaoLibras className="h-8 w-8" />
    </button>
  );
}
