type IconeProps = {
  className?: string;
};

type IconeMaterialProps = IconeProps & {
  nome: string;
};

const tamanhoPorAltura: Record<string, string> = {
  'h-4': 'text-base',
  'h-6': 'text-2xl',
  'h-7': 'text-[28px]',
  'h-11': 'text-[44px]',
  'h-14': 'text-[56px]',
  'h-16': 'text-[64px]',
};

function obterClasseTamanho(className = '') {
  return (
    Object.entries(tamanhoPorAltura).find(([altura]) =>
      className.split(/\s+/).includes(altura),
    )?.[1] ?? 'text-2xl'
  );
}

function IconeMaterial({ className = '', nome }: IconeMaterialProps) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined inline-flex h-[1em] w-[1em] shrink-0 items-center justify-center leading-none ${obterClasseTamanho(
        className,
      )} ${className}`}
    >
      {nome}
    </span>
  );
}

function criarIconeMaterial(nome: string) {
  return function IconeGerado({ className }: IconeProps) {
    return <IconeMaterial className={className} nome={nome} />;
  };
}

export const IconeMais = criarIconeMaterial('add');
export const IconeMenu = criarIconeMaterial('menu');
export const IconeFechar = criarIconeMaterial('close');
export const IconeSetaExterna = criarIconeMaterial('open_in_new');
export const IconeBalanca = criarIconeMaterial('balance');
export const IconeMensagem = criarIconeMaterial('chat_bubble');
export const IconeEscudo = criarIconeMaterial('shield');
export const IconeAnexo = criarIconeMaterial('attach_file');
export const IconeLampada = criarIconeMaterial('emoji_objects');
export const IconeEnviar = criarIconeMaterial('send');
export const IconeAjuda = criarIconeMaterial('help');
export const IconeUsuario = criarIconeMaterial('account_circle');
export const IconeEstrela = criarIconeMaterial('star');
export const IconeInformacao = criarIconeMaterial('info');
export const IconeCoracao = criarIconeMaterial('favorite');
export const IconeMaoLibras = criarIconeMaterial('sign_language');
