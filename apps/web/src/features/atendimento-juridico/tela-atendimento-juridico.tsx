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
    <div className="flex min-h-screen bg-white font-sans text-text-primary">
      <BarraLateral
        abertaMobile={menuMobileAberto}
        aoFechar={() => setMenuMobileAberto(false)}
      />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <BarraSuperior aoAbrirMenu={() => setMenuMobileAberto(true)} />
        <MobileAccessibilityToolbar />

        <main className="flex flex-1 flex-col bg-[radial-gradient(circle_at_50%_0%,#f8fbff_0%,#ffffff_45%,#ffffff_100%)] px-4 pb-8 pt-8 sm:px-6 md:px-10 lg:pb-10 lg:pt-12">
          <section className="mx-auto w-full max-w-[980px] text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-2xl border border-azul-100 bg-azul-50 shadow-[0_10px_32px_rgba(15,54,120,0.06)] lg:h-24 lg:w-24">
              <IconeBalanca className="h-14 w-14 lg:h-16 lg:w-16" />
            </div>

            <h2 className="mx-auto mt-6 max-w-[720px] text-2xl font-bold tracking-normal text-text-primary sm:text-3xl lg:mt-8 lg:text-[32px]">
              Olá, como posso ajudar você hoje?
            </h2>
            <p className="mx-auto mt-3 max-w-[680px] text-base leading-7 text-text-secondary sm:text-lg lg:mt-4">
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
        className="fixed bottom-6 left-4 z-20 grid h-12 w-12 place-items-center rounded-full bg-action text-white shadow-lg lg:hidden"
        onClick={() => setMenuMobileAberto(true)}
        type="button"
      >
        <IconeMensagem className="h-6 w-6" />
      </button>
      <AssistenteAcessibilidade />
    </div>
  );
}
