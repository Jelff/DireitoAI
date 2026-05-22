const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

const workflowItems = [
  'Triagem juridica informativa',
  'Analise de jornada e contrato',
  'RAG da CLT com Qdrant',
  'Calculos trabalhistas assistidos',
];

export function App() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-6 py-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-copper">Direito AI</p>
            <h1 className="mt-2 text-3xl font-semibold">Console inicial da plataforma</h1>
          </div>
          <a
            className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-moss"
            href={`${apiUrl}/health`}
          >
            Health API
          </a>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Analise trabalhista</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/70">
              Primeira tela operacional para validar a comunicacao entre frontend, API e servico de
              IA. A experiencia completa de atendimento sera evoluida a partir desta base.
            </p>

            <form className="mt-6 grid gap-4">
              <label className="grid gap-2 text-sm font-medium">
                Relato do usuario
                <textarea
                  className="min-h-40 rounded-md border border-ink/15 bg-paper/70 p-3 text-sm outline-none ring-copper/30 transition focus:ring-4"
                  placeholder="Ex.: Trabalho 12h por dia como PJ, tenho chefe direto e recebo ordens..."
                />
              </label>
              <button
                className="w-fit rounded-md bg-copper px-5 py-2 text-sm font-semibold text-white transition hover:bg-ink"
                type="button"
              >
                Preparar analise
              </button>
            </form>
          </section>

          <aside className="rounded-lg border border-ink/10 bg-mint p-6">
            <h2 className="text-xl font-semibold">Pipeline de raciocinio</h2>
            <ul className="mt-5 grid gap-3">
              {workflowItems.map((item) => (
                <li className="rounded-md bg-white px-4 py-3 text-sm shadow-sm" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}
