import { IconeInformacao } from './icones';

export function AvisoJuridico() {
  return (
    <aside className="mx-auto mt-8 flex w-full max-w-[800px] gap-3 rounded-xl border border-border-soft border-l-gov-yellow border-l-[5px] bg-white px-4 py-4 shadow-[0_18px_60px_rgba(15,54,120,0.04)] sm:gap-4 sm:px-5 sm:py-5 lg:mt-14 lg:px-6 lg:py-6">
      <IconeInformacao className="mt-1 h-6 w-6 shrink-0 text-gov-blue sm:h-7 sm:w-7" />
      <div>
        <p className="text-sm leading-6 text-text-secondary sm:text-base">
          As respostas são informativas e não substituem orientação jurídica profissional.
        </p>
        <p className="mt-2 text-sm leading-6 text-text-secondary">
          Para casos específicos, consulte um advogado ou a defensoria pública.
        </p>
      </div>
    </aside>
  );
}
