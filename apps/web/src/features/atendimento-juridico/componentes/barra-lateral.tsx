import { conversasRecentes } from '../dados-atendimento';
import type { ConversaRecente } from '../tipos';
import { IconeEscudo, IconeMensagem, IconeMais } from './icones';
import { LogoGovBr } from './logo-gov-br';

function ItemConversa({ conversa }: { conversa: ConversaRecente }) {
  return (
    <button
      className="group grid w-full grid-cols-[4px_1fr_auto] gap-4 rounded-md py-2 text-left transition hover:bg-azul-50"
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

export function BarraLateral() {
  return (
    <aside className="hidden h-screen w-[396px] shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
      <div className="flex min-h-0 flex-1 flex-col px-9 py-8">
        <div className="flex items-center gap-4">
          <LogoGovBr />
          <strong className="text-xl text-azul-950">Direito AI</strong>
          <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-sm font-bold text-emerald-700">
            BETA
          </span>
        </div>

        <button
          className="mt-11 flex h-12 w-full items-center justify-center gap-3 rounded-lg bg-gov-blue text-base font-semibold text-white shadow-[0_10px_24px_rgba(19,81,216,0.22)] transition hover:bg-azul-800"
          type="button"
        >
          <IconeMais className="h-6 w-6" />
          Nova conversa
        </button>

        <nav className="mt-6">
          <button
            className="flex h-12 w-full items-center gap-4 rounded-lg bg-azul-50 px-5 text-base font-semibold text-gov-blue"
            type="button"
          >
            <IconeMensagem className="h-6 w-6" />
            Conversas
          </button>
        </nav>

        <section className="mt-8 min-h-0 flex-1 overflow-y-auto pr-1">
          <h2 className="mb-4 text-base font-bold text-azul-950">Recentes</h2>
          <div className="grid gap-4">
            {conversasRecentes.map((conversa) => (
              <ItemConversa conversa={conversa} key={conversa.id} />
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-lg border border-azul-200 bg-white p-5 shadow-[0_12px_30px_rgba(15,54,120,0.04)]">
          <div className="flex gap-4">
            <IconeEscudo className="mt-1 h-7 w-7 shrink-0 text-gov-green" />
            <div>
              <h2 className="text-sm font-bold text-azul-950">Seus dados estao protegidos</h2>
              <p className="mt-2 text-sm leading-5 text-azul-700">
                Nao armazenamos informacoes pessoais sem seu consentimento.
              </p>
              <a className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-gov-blue" href="#">
                Saiba mais
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      <footer className="flex h-[130px] items-center gap-4 border-t border-slate-200 px-9">
        <div className="relative grid h-14 w-14 place-items-center rounded-full bg-gov-blue text-xl font-semibold text-white">
          AM
          <span className="absolute bottom-1 right-0 h-4 w-4 rounded-full border-2 border-white bg-gov-green" />
        </div>
        <div className="min-w-0 flex-1">
          <strong className="block truncate text-sm text-azul-950">Ana Martins</strong>
          <span className="mt-1 block text-sm text-azul-700">Conta gratuita</span>
        </div>
        <button aria-label="Abrir menu da conta" className="text-azul-700" type="button">
          <span aria-hidden="true" className="text-2xl leading-none">
            ⌄
          </span>
        </button>
      </footer>
    </aside>
  );
}
