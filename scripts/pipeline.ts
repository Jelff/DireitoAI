import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const chalk = {
  blue: (value: string) => value,
  gray: (value: string) => value,
  green: (value: string) => value,
  red: (value: string) => value,
  yellow: (value: string) => value,
};

type PipelineStep = {
  name: string;
  command: string;
  required: boolean;
  description: string;
};

type StepResult = {
  success: boolean;
  duration?: number;
  skipped?: boolean;
  error?: string;
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const tscBin = path.resolve(rootDir, 'node_modules/typescript/bin/tsc');
const npmCli = process.env.npm_execpath;

const steps: PipelineStep[] = [
  {
    name: 'Verificacao Rapida do TypeScript',
    command: 'npm run type-check:quick',
    required: true,
    description: 'Executando a verificacao rapida do TypeScript em todos os workspaces',
  },
  {
    name: 'Analise Completa do TypeScript',
    command: 'npm run type-check:full',
    required: true,
    description: 'Executando a analise completa do TypeScript com deteccao de depreciacoes',
  },
  {
    name: 'Verificacao Estrita do TypeScript',
    command: 'npm run type-check:strict',
    required: true,
    description: 'Executando a verificacao estrita do TypeScript',
  },
  {
    name: 'Verificacao de Qualidade com ESLint',
    command: 'npm run lint:check',
    required: true,
    description: 'Verificando qualidade e padrao de codigo com ESLint',
  },
  {
    name: 'Verificacao de Formatacao com Prettier',
    command: 'npm run format:check',
    required: true,
    description: 'Verificando a formatacao do projeto com Prettier',
  },
  {
    name: 'Audit de Dependencias',
    command: 'npm run audit:check',
    required: true,
    description: 'Verificando vulnerabilidades conhecidas nas dependencias',
  },
  {
    name: 'Deteccao de Duplicacao',
    command: 'npm run duplicates:check',
    required: true,
    description: 'Detectando duplicacao excessiva de codigo',
  },
  {
    name: 'Build do Projeto',
    command: 'npm run build',
    required: true,
    description: 'Gerando a build do monorepo para producao',
  },
];

const quickSteps: PipelineStep[] = [
  {
    name: 'Verificacao Rapida do TypeScript',
    command: 'npm run type-check:quick',
    required: true,
    description: 'Executando a verificacao rapida do TypeScript em todos os workspaces',
  },
  {
    name: 'Verificacao de Qualidade com ESLint',
    command: 'npm run lint:check',
    required: true,
    description: 'Verificando qualidade e padrao de codigo com ESLint',
  },
];

function executeStep(step: PipelineStep, index: number, total: number): StepResult {
  console.log(chalk.blue(`\nEtapa ${index + 1}/${total}: ${step.name}`));
  console.log(chalk.gray(`   ${step.description}`));

  try {
    const startTime = Date.now();

    execSync(step.command, {
      cwd: rootDir,
      stdio: 'inherit',
      encoding: 'utf-8',
    });

    const duration = Number(((Date.now() - startTime) / 1000).toFixed(2));
    console.log(chalk.green(`✅ SUCESSO: ${step.name} concluida em ${duration}s`));

    return { success: true, duration };
  } catch (error) {
    console.log(chalk.red(`❌ FALHA: ${step.name} falhou!`));

    if (step.required) {
      console.log(chalk.red('   Esta etapa e obrigatoria. O pipeline foi interrompido.'));
      return {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }

    console.log(chalk.yellow('   Esta etapa e opcional. Continuando...'));
    return { success: true, skipped: true };
  }
}

function checkPrerequisites() {
  console.log(chalk.blue('Verificando pre-requisitos...'));

  const checks = [
    {
      name: 'Node.js',
      check: () => process.version,
    },
    {
      name: 'NPM',
      check: () => npmCli ?? process.env.npm_command ?? 'ENCONTRADO',
    },
    {
      name: 'TypeScript',
      check: () => (fs.existsSync(tscBin) ? 'ENCONTRADO' : false),
    },
    { name: 'package.json', check: () => fs.existsSync(path.join(rootDir, 'package.json')) },
    { name: 'tsconfig.json', check: () => fs.existsSync(path.join(rootDir, 'tsconfig.json')) },
    {
      name: 'tsconfig.strict.json',
      check: () => fs.existsSync(path.join(rootDir, 'tsconfig.strict.json')),
    },
    {
      name: 'eslint.config.js',
      check: () => fs.existsSync(path.join(rootDir, 'eslint.config.js')),
    },
  ];

  let allGood = true;

  checks.forEach((check) => {
    const result = check.check();

    if (!result) {
      console.log(chalk.red(`AUSENTE: ${check.name}: nao encontrado`));
      allGood = false;
      return;
    }

    const version = typeof result === 'string' ? result.trim() : 'ENCONTRADO';
    console.log(chalk.green(`OK: ${check.name}: ${version}`));
  });

  if (!allGood) {
    console.log(chalk.red('\nAlguns pre-requisitos nao foram atendidos!'));
    console.log(chalk.yellow('Dicas:'));
    console.log(chalk.yellow('- Verifique se voce esta na pasta correta do projeto'));
    console.log(chalk.yellow('- Garanta que todos os arquivos de configuracao existam'));
    process.exit(1);
  }

  console.log(chalk.green('\nTodos os pre-requisitos foram atendidos!'));
}

function generatePipelineReport(
  results: Array<{ step: PipelineStep; result: StepResult }>,
  totalTime: string,
  mode: string,
) {
  console.log(chalk.blue('\n' + '='.repeat(60)));
  console.log(chalk.blue('RELATORIO DO PIPELINE DIREITO AI'));
  console.log(chalk.blue('='.repeat(60)));

  const successful = results.filter((item) => item.result.success).length;
  const failed = results.filter((item) => !item.result.success).length;

  console.log(chalk.gray(`Modo do pipeline: ${mode.toUpperCase()}`));
  console.log(chalk.gray(`Tempo total: ${totalTime}s`));
  console.log(chalk.green(`Etapas concluidas: ${successful}`));
  console.log(chalk.red(`Etapas com falha: ${failed}`));
  console.log('');
  console.log('RESULTADOS:');
  console.log('--------');

  results.forEach(({ step, result }) => {
    const status = result.success ? '✅ SUCESSO' : '❌ FALHA';
    const time = result.duration ? ` (${result.duration}s)` : '';
    const statusColor = result.success ? chalk.green : chalk.red;
    console.log(`${statusColor(status)}: ${step.name}${time}`);
  });

  console.log('');

  const hasTypeScriptFailure = results.some(
    (item) => item.step.name.includes('TypeScript') && !item.result.success,
  );
  const eslintResult = results.find((item) => item.step.name.includes('ESLint'));
  const prettierResult = results.find((item) => item.step.name.includes('Prettier'));
  const buildResult = results.find((item) => item.step.name.includes('Build'));

  console.log('ANALISE:');
  console.log('---------');
  console.log(
    `Analise de TypeScript: ${
      hasTypeScriptFailure ? chalk.red('FALHOU') : chalk.green('APROVADA')
    } - Verificacao de tipos e depreciacoes`,
  );

  if (eslintResult) {
    console.log(
      `Qualidade com ESLint: ${
        eslintResult.result.success ? chalk.green('APROVADA') : chalk.red('FALHOU')
      } - Verificacao de qualidade e padrao de codigo`,
    );
  }

  if (prettierResult) {
    console.log(
      `Formatacao com Prettier: ${
        prettierResult.result.success ? chalk.green('APROVADA') : chalk.red('FALHOU')
      } - Verificacao de formatacao`,
    );
  }

  if (buildResult) {
    console.log(
      `Processo de build: ${
        buildResult.result.success ? chalk.green('APROVADO') : chalk.red('FALHOU')
      } - Verificacao da build de producao`,
    );
  }

  console.log('');

  return { successful, failed };
}

async function runPipeline(mode = 'full') {
  console.log(chalk.yellow('Iniciando o pipeline do Direito AI\n'));
  console.log(chalk.blue('==================================='));
  console.log(chalk.gray(`Modo: ${mode.toUpperCase()}`));
  console.log(chalk.gray('Espelhando o workflow ci.yml do GitHub Actions'));
  console.log('');

  const startTime = Date.now();
  const stepsToRun = mode === 'quick' ? quickSteps : steps;

  if (mode === 'quick') {
    console.log(chalk.yellow('Modo rapido: executando apenas as verificacoes essenciais'));
  } else {
    console.log(chalk.blue('Modo completo: executando o pipeline com todas as verificacoes'));
  }

  checkPrerequisites();

  const results: Array<{ step: PipelineStep; result: StepResult }> = [];

  for (let index = 0; index < stepsToRun.length; index += 1) {
    const step = stepsToRun[index];
    const result = executeStep(step, index, stepsToRun.length);
    results.push({ step, result });

    if (!result.success) {
      break;
    }
  }

  const totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
  const { failed } = generatePipelineReport(results, totalTime, mode);

  if (failed > 0) {
    console.log(chalk.red('O PIPELINE FALHOU!'));
    console.log(chalk.red('Verifique os detalhes das etapas acima.'));
    console.log(chalk.red('Corrija todos os problemas antes de prosseguir.'));
    process.exit(1);
  }

  console.log(chalk.green('PIPELINE CONCLUIDO COM SUCESSO!'));
  console.log(chalk.green('Todas as verificacoes de qualidade foram aprovadas.'));
  process.exit(0);
}

const args = process.argv.slice(2);
const mode = args.includes('--quick') ? 'quick' : 'full';

if (args.includes('--help')) {
  console.log(`
Pipeline do Direito AI

Uso: npm run pipeline -- [opcoes]

Opcoes:
  --quick    Executa o pipeline rapido (setup + type-check + eslint)
  --full     Executa o pipeline completo (padrao)
  --help     Exibe esta ajuda

Comandos:
  npm run pipeline
  npm run pipeline:quick
  npm test
`);
  process.exit(0);
}

await runPipeline(mode);
