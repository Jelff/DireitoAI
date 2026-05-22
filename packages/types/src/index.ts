export type LegalAnalysisStatus = 'pending' | 'completed' | 'failed';

export type LegalAnalysisRequest = {
  message: string;
};

export type LegalAnalysisResponse = {
  status: LegalAnalysisStatus;
  response: string;
};
