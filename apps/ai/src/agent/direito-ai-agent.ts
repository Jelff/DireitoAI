import { RunnableLambda } from '@langchain/core/runnables';

import { applyLegalGuardrails } from '../guardrails/legal-guardrails.js';
import { contractOcrTool } from '../tools/contract-ocr.tool.js';
import { laborCalculatorTool } from '../tools/labor-calculator.tool.js';
import { legalRetrieverTool } from '../tools/legal-retriever.tool.js';
import { webSearchTool } from '../tools/web-search.tool.js';
import { direitoAiSystemPrompt } from './system-prompt.js';

type AgentInput = {
  message: string;
};

type AgentOutput = {
  status: 'ok';
  provider: 'pending';
  systemPromptVersion: string;
  response: string;
  tools: string[];
};

export function createDireitoAiAgent() {
  return RunnableLambda.from<AgentInput, Promise<AgentOutput>>(async (input) => {
    const tools = [legalRetrieverTool, laborCalculatorTool, contractOcrTool, webSearchTool];
    const guardedMessage = applyLegalGuardrails(input.message);

    return {
      status: 'ok',
      provider: 'pending',
      systemPromptVersion: '2026-05-21',
      response: buildInformativePlaceholderResponse(guardedMessage),
      tools: tools.map((tool) => tool.name),
    };
  });
}

function buildInformativePlaceholderResponse(message: string) {
  return [
    '### 1. Resumo da Situacao',
    `Relato recebido para triagem informativa: "${message}".`,
    '',
    '### 2. Enquadramento Legal',
    'A analise completa dependera da integracao futura com RAG da CLT, jurisprudencia e ferramentas de calculo.',
    '',
    '### 3. Analise Tecnica',
    'Com base nas informacoes fornecidas, ainda nao e possivel concluir com precisao. O agente devera comparar contrato formal, pratica real, jornada, remuneracao e elementos como subordinação, habitualidade, onerosidade e pessoalidade.',
    '',
    '### 4. Direitos e Deveres',
    'Podem existir direitos ou deveres trabalhistas envolvidos, mas eles devem ser apresentados como possibilidades juridicas apos consulta as fontes e validacao dos fatos.',
    '',
    '### 5. Orientacoes Praticas',
    'Organize documentos, registros de jornada, comprovantes de pagamento e contrato. Quando necessario, avalie consulta com advogado especializado, sindicato ou orgao competente.',
    '',
    `Contexto do prompt carregado: ${direitoAiSystemPrompt.length} caracteres.`,
  ].join('\n');
}
