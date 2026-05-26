import { IconeInformacao } from './icones';

export function AvisoJuridico() {
  return (
    <aside className="mx-auto mt-10 flex w-full max-w-[800px] gap-4 rounded-2xl border border-border-soft border-l-gov-yellow border-l-[5px] bg-white px-5 py-5 shadow-[0_18px_60px_rgba(15,54,120,0.04)] lg:mt-14 lg:px-6 lg:py-6">
      <IconeInformacao className="mt-1 h-7 w-7 shrink-0 text-gov-blue" />
      <div>
        <p className="text-base leading-6 text-text-secondary">
          As respostas são informativas e não substituem orientação jurídica profissional.
        </p>
        <p className="mt-2 text-sm leading-6 text-text-secondary">
          Para casos específicos, consulte um advogado ou a defensoria pública.
        </p>
      </div>
    </aside>
  );
}
