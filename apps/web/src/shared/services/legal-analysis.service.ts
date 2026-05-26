import { apiClient } from './api-client';

export type LegalAnalysisRequest = {
  message: string;
};

export type LegalAnalysisResponse = {
  response?: string;
  status: 'pending' | 'completed' | 'failed' | 'error';
  message?: string;
};

export const legalAnalysisService = {
  analyze(request: LegalAnalysisRequest) {
    return apiClient.request<LegalAnalysisResponse>('/legal/analyze', {
      body: request,
      method: 'POST',
    });
  },
};
