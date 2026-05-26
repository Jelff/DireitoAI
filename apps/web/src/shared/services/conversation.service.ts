export type ConversationSummary = {
  id: string;
  title: string;
  preview: string;
  updatedAt: string;
};

export type CreateConversationInput = {
  initialMessage?: string;
};

export const conversationService = {
  async list(): Promise<ConversationSummary[]> {
    return [];
  },

  async create(input: CreateConversationInput): Promise<ConversationSummary> {
    return {
      id: crypto.randomUUID(),
      preview: input.initialMessage ?? '',
      title: 'Nova conversa',
      updatedAt: new Date().toISOString(),
    };
  },
};
