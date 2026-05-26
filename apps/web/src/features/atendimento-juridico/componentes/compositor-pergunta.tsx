import { IconeAnexo, IconeEnviar, IconeLampada } from './icones';

export function CompositorPergunta() {
  return (
    <section className="mx-auto mt-8 w-full max-w-[800px] rounded-2xl border border-border-soft bg-white p-4 shadow-[0_18px_60px_rgba(15,54,120,0.04)] sm:p-5 lg:mt-10">
      <label className="sr-only" htmlFor="pergunta-juridica">
        Descreva sua dúvida ou situação
      </label>
      <textarea
        className="min-h-[84px] w-full resize-none border-none bg-transparent text-base text-text-primary outline-none placeholder:text-text-secondary sm:min-h-[66px]"
        id="pergunta-juridica"
        placeholder="Descreva sua dúvida ou situação..."
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid gap-3 sm:flex sm:flex-wrap sm:gap-4">
          <button className="flex h-12 items-center justify-center gap-3 rounded-lg border border-border-soft px-4 text-sm font-medium text-text-primary transition hover:bg-azul-50 sm:justify-start" type="button">
            <IconeAnexo className="h-6 w-6 text-text-secondary" />
            Anexar arquivo
          </button>
          <button className="flex h-12 items-center justify-center gap-3 rounded-lg border border-border-soft px-4 text-sm font-medium text-text-primary transition hover:bg-azul-50 sm:justify-start" type="button">
            <IconeLampada className="h-6 w-6 text-gov-yellow" />
            Exemplos de perguntas
          </button>
        </div>

        <button
          aria-label="Enviar pergunta"
          className="grid h-[52px] w-full place-items-center rounded-lg bg-action text-white shadow-[0_12px_28px_rgba(19,81,216,0.25)] transition hover:bg-action-hover sm:w-[52px] sm:rounded-full"
          type="button"
        >
          <IconeEnviar className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
}
