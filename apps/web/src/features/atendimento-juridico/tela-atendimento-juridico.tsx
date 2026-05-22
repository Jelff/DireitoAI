import { AssistenteAcessibilidade } from './componentes/assistente-acessibilidade';
import { AvisoJuridico } from './componentes/aviso-juridico';
import { BarraLateral } from './componentes/barra-lateral';
import { BarraSuperior } from './componentes/barra-superior';
import { CompositorPergunta } from './componentes/compositor-pergunta';
import { IconeMensagem } from './componentes/icones';
import { RodapeInstitucional } from './componentes/rodape-institucional';
import { SugestoesPerguntas } from './componentes/sugestoes-perguntas';

export function TelaAtendimentoJuridico() {
  return (
    <div className="flex min-h-screen bg-white font-sans text-azul-950">
      <BarraLateral />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <BarraSuperior />

        <main className="flex flex-1 flex-col bg-[radial-gradient(circle_at_50%_0%,#f8fbff_0%,#ffffff_45%,#ffffff_100%)] px-6 pb-10 pt-12 md:px-10">
          <section className="mx-auto w-full max-w-[980px] text-center">
            <div className="mx-auto grid h-24 w-24 place-items-center rounded-2xl border border-azul-100 bg-azul-50 shadow-[0_10px_32px_rgba(15,54,120,0.06)]">
              <span aria-hidden="true" className="text-[54px] leading-none">
                ⚖
              </span>
            </div>

            <h2 className="mt-8 text-3xl font-bold tracking-tight text-azul-950 md:text-[32px]">
              Ola, como posso ajudar voce hoje?
            </h2>
            <p className="mt-4 text-lg text-azul-700">
              Tire duvidas sobre leis trabalhistas, direitos, deveres e muito mais.
            </p>
          </section>

          <CompositorPergunta />
          <SugestoesPerguntas />
          <AvisoJuridico />
        </main>

        <RodapeInstitucional />
      </div>

      <button
        aria-label="Abrir conversas"
        className="fixed bottom-6 left-6 z-20 grid h-12 w-12 place-items-center rounded-full bg-gov-blue text-white shadow-lg lg:hidden"
        type="button"
      >
        <IconeMensagem className="h-6 w-6" />
      </button>
      <AssistenteAcessibilidade />
    </div>
  );
}
