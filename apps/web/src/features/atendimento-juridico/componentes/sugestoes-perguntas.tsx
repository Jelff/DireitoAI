import { sugestoesPerguntas } from '../dados-atendimento';

export function SugestoesPerguntas() {
  return (
    <section className="mx-auto mt-6 w-full max-w-[800px] sm:mt-8">
      <h2 className="text-sm font-bold text-text-primary">Sugestões para você</h2>
      <div className="mt-3 grid gap-2 min-[420px]:grid-cols-2 sm:mt-4 sm:flex sm:flex-wrap sm:gap-4">
        {sugestoesPerguntas.map((sugestao) => (
          <button
            className="min-h-11 rounded-lg border border-border-soft bg-white px-4 py-2 text-sm leading-5 text-text-primary transition hover:border-blue-300 hover:bg-azul-50 sm:rounded-full sm:px-5"
            key={sugestao.id}
            type="button"
          >
            {sugestao.texto}
          </button>
        ))}
      </div>
    </section>
  );
}
