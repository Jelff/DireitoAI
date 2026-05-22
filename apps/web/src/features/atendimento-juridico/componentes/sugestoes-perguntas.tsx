import { sugestoesPerguntas } from '../dados-atendimento';

export function SugestoesPerguntas() {
  return (
    <section className="mx-auto mt-8 w-full max-w-[800px]">
      <h2 className="text-sm font-bold text-azul-950">Sugestoes para voce</h2>
      <div className="mt-4 flex flex-wrap gap-4">
        {sugestoesPerguntas.map((sugestao) => (
          <button
            className="h-[42px] rounded-full border border-slate-200 bg-white px-5 text-sm text-azul-950 transition hover:border-blue-300 hover:bg-azul-50"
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
