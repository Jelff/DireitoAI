import { z } from 'zod';

export const legalAnalysisRequestSchema = z.object({
  message: z.string().min(1),
});

export type LegalAnalysisRequestInput = z.infer<typeof legalAnalysisRequestSchema>;
