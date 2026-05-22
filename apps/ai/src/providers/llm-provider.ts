export type LlmProviderRequest = {
  systemPrompt: string;
  userMessage: string;
};

export type LlmProviderResponse = {
  content: string;
  model: string;
};

export interface LlmProvider {
  generate(request: LlmProviderRequest): Promise<LlmProviderResponse>;
}
