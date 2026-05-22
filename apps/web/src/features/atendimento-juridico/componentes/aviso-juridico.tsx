import { IconeInformacao } from './icones';

export function AvisoJuridico() {
  return (
    <aside className="mx-auto mt-14 flex w-full max-w-[800px] gap-4 rounded-2xl border border-slate-200 border-l-gov-yellow border-l-[5px] bg-white px-6 py-6 shadow-[0_18px_60px_rgba(15,54,120,0.04)]">
      <IconeInformacao className="mt-1 h-7 w-7 shrink-0 text-gov-blue" />
      <div>
        <p className="text-base text-azul-800">
          As respostas sao informativas e nao substituem orientacao juridica profissional.
        </p>
        <p className="mt-2 text-sm text-azul-700">
          Para casos especificos, consulte um advogado ou a defensoria publica.
        </p>
      </div>
    </aside>
  );
}
