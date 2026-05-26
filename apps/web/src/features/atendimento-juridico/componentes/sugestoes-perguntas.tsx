import { sugestoesPerguntas } from '../dados-atendimento';

export function SugestoesPerguntas() {
  return (
    <section className="mx-auto mt-8 w-full max-w-[800px]">
      <h2 className="text-sm font-bold text-text-primary">Sugestões para você</h2>
      <div className="mt-4 grid gap-3 sm:flex sm:flex-wrap sm:gap-4">
        {sugestoesPerguntas.map((sugestao) => (
          <button
            className="min-h-[42px] rounded-full border border-border-soft bg-white px-5 py-2 text-sm text-text-primary transition hover:border-blue-300 hover:bg-azul-50"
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
