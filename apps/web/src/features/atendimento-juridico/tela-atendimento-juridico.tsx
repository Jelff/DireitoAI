import { useState } from 'react';

import { MobileAccessibilityToolbar } from '../../shared/accessibility';
import { AssistenteAcessibilidade } from './componentes/assistente-acessibilidade';
import { AvisoJuridico } from './componentes/aviso-juridico';
import { BarraLateral } from './componentes/barra-lateral';
import { BarraSuperior } from './componentes/barra-superior';
import { CompositorPergunta } from './componentes/compositor-pergunta';
import { IconeBalanca, IconeMensagem } from './componentes/icones';
import { RodapeInstitucional } from './componentes/rodape-institucional';
import { SugestoesPerguntas } from './componentes/sugestoes-perguntas';

export function TelaAtendimentoJuridico() {
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);

  return (
    <div className="flex min-h-dvh overflow-x-hidden bg-white font-sans text-text-primary">
      <AssistenteAcessibilidade />

      <BarraLateral
        abertaMobile={menuMobileAberto}
        aoFechar={() => setMenuMobileAberto(false)}
      />

      <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
        <BarraSuperior aoAbrirMenu={() => setMenuMobileAberto(true)} />
        <MobileAccessibilityToolbar />

        <main
          className="flex flex-1 flex-col bg-[radial-gradient(circle_at_50%_0%,#f8fbff_0%,#ffffff_42%,#ffffff_100%)] px-4 pb-8 pt-6 sm:px-6 md:px-8 lg:px-10 lg:pb-10 lg:pt-12"
          data-chat-main-container
        >
          <section className="mx-auto w-full max-w-[980px] text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-azul-100 bg-azul-50 shadow-[0_10px_32px_rgba(15,54,120,0.06)] sm:h-20 sm:w-20 lg:h-24 lg:w-24">
              <IconeBalanca className="h-11 w-11 sm:h-14 sm:w-14 lg:h-16 lg:w-16" />
            </div>

            <h2 className="mx-auto mt-4 max-w-[720px] text-[1.65rem] font-bold leading-tight tracking-normal text-text-primary sm:mt-6 sm:text-3xl lg:mt-8 lg:text-[32px]">
              Olá, como posso ajudar você hoje?
            </h2>
            <p className="mx-auto mt-3 max-w-[680px] text-sm leading-6 text-text-secondary sm:text-base md:text-lg lg:mt-4">
              Tire dúvidas sobre leis trabalhistas, direitos, deveres e muito mais.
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
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 z-20 grid h-12 w-12 place-items-center rounded-full bg-action text-white shadow-lg transition hover:bg-action-hover lg:hidden"
        onClick={() => setMenuMobileAberto(true)}
        type="button"
      >
        <IconeMensagem className="h-6 w-6" />
      </button>
    </div>
  );
}
