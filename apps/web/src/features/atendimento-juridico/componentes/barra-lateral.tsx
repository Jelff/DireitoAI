import { conversasRecentes } from '../dados-atendimento';
import type { ConversaRecente } from '../tipos';
import {
  IconeEscudo,
  IconeFechar,
  IconeMensagem,
  IconeMais,
  IconeSetaExterna,
} from './icones';
import { LogoGovBr } from './logo-gov-br';

type BarraLateralProps = {
  abertaMobile: boolean;
  aoFechar: () => void;
};

function ItemConversa({ conversa }: { conversa: ConversaRecente }) {
  return (
    <button
      className="group grid w-full grid-cols-[4px_minmax(0,1fr)_auto] gap-3 rounded-md py-2 text-left transition hover:bg-azul-50 sm:gap-4"
      type="button"
    >
      <span className={conversa.ativa ? 'mt-1 h-[50px] rounded-full bg-gov-blue' : 'mt-1 h-[50px]'} />
      <span className="min-w-0">
        <span className="block truncate text-[15px] font-semibold text-azul-950">{conversa.titulo}</span>
        <span className="mt-2 block truncate text-[13px] text-azul-700">{conversa.resumo}</span>
      </span>
      <span className="pt-1 text-[13px] text-azul-700">{conversa.data}</span>
    </button>
  );
}

export function BarraLateral({ abertaMobile, aoFechar }: BarraLateralProps) {
  return (
    <>
      <button
        aria-label="Fechar menu lateral"
        className={`fixed inset-0 z-30 bg-text-primary/35 transition-opacity lg:hidden ${
          abertaMobile ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={aoFechar}
        type="button"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[min(92vw,360px)] shrink-0 flex-col border-r border-border-soft bg-white transition-transform duration-200 sm:w-[min(88vw,396px)] lg:static lg:z-auto lg:self-stretch lg:translate-x-0 ${
          abertaMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex min-h-0 flex-1 flex-col px-4 py-5 sm:px-8 lg:px-9 lg:py-8">
          <div className="flex items-center gap-4 lg:justify-center">
            <LogoGovBr />
            <button
              aria-label="Fechar menu lateral"
              className="ml-auto grid h-10 w-10 place-items-center rounded-lg text-text-secondary transition hover:bg-azul-50 hover:text-action lg:hidden"
              onClick={aoFechar}
              type="button"
            >
              <IconeFechar className="h-6 w-6" />
            </button>
          </div>

          <button
            className="mt-7 flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-action text-base font-semibold text-white shadow-[0_10px_24px_rgba(19,81,216,0.22)] transition hover:bg-action-hover lg:mt-11"
            type="button"
          >
            <IconeMais className="h-6 w-6" />
            Nova conversa
          </button>

          <nav className="mt-6">
            <button
              className="flex h-12 w-full items-center gap-4 rounded-lg bg-azul-50 px-5 text-base font-semibold text-action"
              type="button"
            >
              <IconeMensagem className="h-6 w-6" />
              Conversas
            </button>
          </nav>

          <section className="mt-6 min-h-0 flex-1 overflow-y-auto pr-1 sm:mt-8">
            <h2 className="mb-4 text-base font-bold text-text-primary">
              Recentes
            </h2>
            <div className="grid gap-4">
              {conversasRecentes.map((conversa) => (
                <ItemConversa conversa={conversa} key={conversa.id} />
              ))}
            </div>
          </section>

          <section className="mt-6 rounded-lg border border-azul-200 bg-white p-4 shadow-[0_12px_30px_rgba(15,54,120,0.04)] sm:mt-8 sm:p-5">
            <div className="flex gap-4">
              <IconeEscudo className="mt-1 h-7 w-7 shrink-0 text-gov-green" />
              <div>
                <h2 className="text-sm font-bold text-text-primary">
                  Seus dados estão protegidos
                </h2>
                <p className="mt-2 text-sm leading-5 text-text-secondary">
                  Não armazenamos informações pessoais sem seu consentimento.
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-action"
                  href="#"
                >
                  Saiba mais
                  <IconeSetaExterna className="h-4 w-4" />
                </a>
              </div>
            </div>
          </section>
        </div>

        <footer className="border-t border-border-soft bg-white px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 sm:px-8 lg:px-9">
          <button
            aria-label="Abrir menu da conta de Ana Martins"
            className="flex min-h-[88px] w-full items-center gap-3 rounded-lg border border-border-soft bg-white p-3 text-left transition hover:bg-azul-50 sm:gap-4 sm:p-4"
            type="button"
          >
            <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-action text-xl font-semibold text-white">
              AM
              <span className="absolute bottom-1 right-0 h-4 w-4 rounded-full border-2 border-white bg-gov-green" />
            </span>

            <span className="min-w-0 flex-1">
              <strong className="block truncate text-sm text-text-primary">
                Ana Martins
              </strong>
              <span className="mt-1 block text-sm text-text-secondary">
                Conta gratuita
              </span>
            </span>

            <span aria-hidden="true" className="text-2xl leading-none text-text-secondary">
              ˅
            </span>
          </button>
        </footer>
      </aside>
    </>
  );
}
