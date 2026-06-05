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

export function IconeMais({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="add" />;
}

export function IconeMenu({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="menu" />;
}

export function IconeFechar({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="close" />;
}

export function IconeSetaExterna({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="open_in_new" />;
}

export function IconeBalanca({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="balance" />;
}

export function IconeMensagem({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="chat_bubble" />;
}

export function IconeEscudo({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="shield" />;
}

export function IconeAnexo({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="attach_file" />;
}

export function IconeLampada({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="emoji_objects" />;
}

export function IconeEnviar({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="send" />;
}

export function IconeAjuda({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="help" />;
}

export function IconeUsuario({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="account_circle" />;
}

export function IconeEstrela({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="star" />;
}

export function IconeInformacao({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="info" />;
}

export function IconeCoracao({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="favorite" />;
}

export function IconeMaoLibras({ className }: IconeProps) {
  return <IconeMaterial className={className} nome="sign_language" />;
}
