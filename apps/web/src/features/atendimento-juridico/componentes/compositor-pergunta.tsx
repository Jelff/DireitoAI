import { IconeAnexo, IconeEnviar, IconeLampada } from './icones';

export function CompositorPergunta() {
  return (
    <section className="mx-auto mt-10 w-full max-w-[800px] rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_18px_60px_rgba(15,54,120,0.04)]">
      <label className="sr-only" htmlFor="pergunta-juridica">
        Descreva sua duvida ou situacao
      </label>
      <textarea
        className="min-h-[66px] w-full resize-none border-none bg-transparent text-base text-azul-950 outline-none placeholder:text-azul-700"
        id="pergunta-juridica"
        placeholder="Descreva sua duvida ou situacao..."
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-4">
          <button className="flex h-12 items-center gap-3 rounded-lg border border-slate-200 px-4 text-sm font-medium text-azul-950 transition hover:bg-azul-50" type="button">
            <IconeAnexo className="h-6 w-6 text-azul-700" />
            Anexar arquivo
          </button>
          <button className="flex h-12 items-center gap-3 rounded-lg border border-slate-200 px-4 text-sm font-medium text-azul-950 transition hover:bg-azul-50" type="button">
            <IconeLampada className="h-6 w-6 text-gov-yellow" />
            Exemplos de perguntas
          </button>
        </div>

        <button
          aria-label="Enviar pergunta"
          className="grid h-[52px] w-[52px] place-items-center rounded-full bg-gov-blue text-white shadow-[0_12px_28px_rgba(19,81,216,0.25)] transition hover:bg-azul-800"
          type="button"
        >
          <IconeEnviar className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}
