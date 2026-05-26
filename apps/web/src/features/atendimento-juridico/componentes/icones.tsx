type IconeProps = {
  className?: string;
};

export function IconeMais({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

export function IconeMenu({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

export function IconeFechar({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

export function IconeSetaExterna({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path d="M8 6h10v10M18 6 7 17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

export function IconeBalanca({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 64 64">
      <path d="M32 14v34M22 48h20M26 54h12" stroke="#0b55d9" strokeLinecap="round" strokeWidth="4" />
      <path d="M18 21h28M32 14c0 4.2-6.8 4.2-6.8 0s6.8-4.2 6.8 0Z" fill="#0b55d9" />
      <path d="m18 21-9 19h18L18 21Zm28 0-9 19h18l-9-19Z" stroke="#0b55d9" strokeLinejoin="round" strokeWidth="3" />
      <path d="M25 48h14" stroke="#168821" strokeLinecap="round" strokeWidth="4" />
    </svg>
  );
}

export function IconeMensagem({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path
        d="M5 6.75A2.75 2.75 0 0 1 7.75 4h8.5A2.75 2.75 0 0 1 19 6.75v5.5A2.75 2.75 0 0 1 16.25 15H10l-4.5 3.75V15.3A2.75 2.75 0 0 1 5 13.7V6.75Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path d="M8.5 8h7M8.5 11h4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

export function IconeEscudo({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path
        d="M12 3.8 18.5 6v5.2c0 4.1-2.6 7.7-6.5 9-3.9-1.3-6.5-4.9-6.5-9V6L12 3.8Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path d="m9.5 12 1.7 1.7 3.4-4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

export function IconeAnexo({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path
        d="m8.2 12.6 5.7-5.7a3.1 3.1 0 0 1 4.4 4.4l-6.8 6.8a4.4 4.4 0 0 1-6.2-6.2l6.4-6.4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function IconeLampada({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path
        d="M9.5 18h5M10 21h4M8 11a4 4 0 1 1 8 0c0 1.4-.7 2.4-1.7 3.3-.6.6-.9 1.2-.9 2H10.6c0-.8-.3-1.4-.9-2C8.7 13.4 8 12.4 8 11Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function IconeEnviar({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path
        d="m5 12 14-7-5 14-2.5-6.5L5 12Z"
        fill="currentColor"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function IconeAjuda({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M9.7 9.2a2.4 2.4 0 0 1 4.6 1c0 1.7-1.7 2.1-2.1 3.3M12 17.2h.01"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.9"
      />
    </svg>
  );
}

export function IconeUsuario({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="8.4" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M5.8 19.5c.9-3 3.1-4.7 6.2-4.7s5.3 1.7 6.2 4.7"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function IconeEstrela({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path
        d="m12 3.8 2.3 4.7 5.2.7-3.8 3.7.9 5.2-4.6-2.5-4.6 2.5.9-5.2-3.8-3.7 5.2-.7L12 3.8Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function IconeInformacao({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm.9 13.5h-1.8v-6h1.8v6ZM12 8.8a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z" />
    </svg>
  );
}

export function IconeCoracao({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path
        d="M12 20s-7-4.2-9-9.2C1.6 7.2 4 4.5 7 4.5c1.8 0 3.2 1 4 2.2.8-1.2 2.2-2.2 4-2.2 3 0 5.4 2.7 4 6.3C19 15.8 12 20 12 20Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function IconeMaoLibras({ className }: IconeProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path
        d="M8.8 11.5V5.8a1.2 1.2 0 0 1 2.4 0v5.1M11.2 10.6V4.9a1.2 1.2 0 0 1 2.4 0v6M13.6 10.7V6.2a1.2 1.2 0 1 1 2.4 0v6.5M16 12.4V8.7a1.2 1.2 0 1 1 2.4 0v5.1c0 4-2.2 6.7-6.2 6.7-2.7 0-4.5-1.2-5.8-3.5l-1.7-3a1.3 1.3 0 0 1 2.2-1.4l1.9 2.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}
