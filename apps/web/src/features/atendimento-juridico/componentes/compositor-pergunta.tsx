import { IconeAnexo, IconeEnviar, IconeLampada } from './icones';

export function CompositorPergunta() {
  return (
    <section className="mx-auto mt-6 w-full max-w-[800px] rounded-xl border border-border-soft bg-white p-3 shadow-[0_18px_60px_rgba(15,54,120,0.04)] sm:mt-8 sm:p-5 lg:mt-10">
      <label className="sr-only" htmlFor="pergunta-juridica">
        Descreva sua dúvida ou situação
      </label>
      <textarea
        className="min-h-[104px] w-full resize-none border-none bg-transparent p-1 text-base leading-6 text-text-primary outline-none placeholder:text-text-secondary sm:min-h-[72px]"
        id="pergunta-juridica"
        placeholder="Descreva sua dúvida ou situação..."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-4">
          <button
            className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border-soft px-3 text-sm font-medium text-text-primary transition hover:bg-azul-50 sm:h-12 sm:justify-start sm:gap-3 sm:px-4"
            type="button"
          >
            <IconeAnexo className="h-6 w-6 text-text-secondary" />
            Anexar arquivo
          </button>
          <button
            className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border-soft px-3 text-sm font-medium text-text-primary transition hover:bg-azul-50 sm:h-12 sm:justify-start sm:gap-3 sm:px-4"
            type="button"
          >
            <IconeLampada className="h-6 w-6 text-gov-yellow" />
            Exemplos de perguntas
          </button>
        </div>

        <button
          aria-label="Enviar pergunta"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-action px-4 font-semibold text-white shadow-[0_12px_28px_rgba(19,81,216,0.25)] transition hover:bg-action-hover sm:grid sm:h-[52px] sm:w-[52px] sm:place-items-center sm:rounded-full sm:px-0"
          type="button"
        >
          <IconeEnviar className="h-6 w-6 translate-x-0.5" />
          <span className="sm:sr-only">Enviar</span>
        </button>
      </div>
    </section>
  );
}
