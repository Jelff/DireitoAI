const prohibitedToneTerms = ['exploracao', 'luta', 'defesa contra empresas'];

export function applyLegalGuardrails(message: string) {
  const trimmedMessage = message.trim();

  return prohibitedToneTerms.reduce(
    (currentMessage, term) => currentMessage.replaceAll(term, 'situacao juridica'),
    trimmedMessage,
  );
}
