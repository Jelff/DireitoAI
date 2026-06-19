import { execSync } from 'node:child_process';
import fs from 'node:fs';

import ts from '../node_modules/typescript/lib/typescript.js';

const chalk = {
  blue: (value: string) => value,
  gray: (value: string) => value,
  green: (value: string) => value,
  red: (value: string) => value,
  yellow: (value: string) => value,
  magenta: (value: string) => value,
};

type FormattedDiagnostic = {
  file?: string;
  line?: number;
  column?: number;
  type: 'warning' | 'error';
  code: string;
  message: string;
  isDeprecation: boolean;
  fullLine: string;
};

type TypeScriptCheckResult = {
  configFile: string;
  exitCode: number;
  output: string;
  errors: FormattedDiagnostic[];
  warnings: FormattedDiagnostic[];
  deprecations: FormattedDiagnostic[];
  hasErrors: boolean;
  hasWarnings: boolean;
  hasDeprecations: boolean;
};

const deprecationPatterns = [
  /deprecated/i,
  /This overload is deprecated/i,
  /has been deprecated/i,
  /is deprecated/i,
  /will be removed/i,
  /no longer supported/i,
  /React\.FC.*deprecated/i,
  /componentWillMount.*deprecated/i,
  /componentWillReceiveProps.*deprecated/i,
  /componentWillUpdate.*deprecated/i,
  /substr.*deprecated/i,
  /escape.*deprecated/i,
  /unescape.*deprecated/i,
  /Consider using.*instead/i,
  /Use.*instead/i,
  /This syntax is deprecated/i,
];

function toMessageText(messageText: string | ts.DiagnosticMessageChain) {
  return ts.flattenDiagnosticMessageText(messageText, '\n');
}

function formatDiagnostic(diagnostic: ts.Diagnostic): FormattedDiagnostic {
  const message = toMessageText(diagnostic.messageText);
  const type = diagnostic.category === ts.DiagnosticCategory.Warning ? 'warning' : 'error';
  const code = `TS${diagnostic.code}`;
  const isDeprecation = deprecationPatterns.some((pattern) => pattern.test(message));

  if (diagnostic.file && typeof diagnostic.start === 'number') {
    const { line, character } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start);
    const fullLine = `${diagnostic.file.fileName}(${line + 1},${
      character + 1
    }): ${type} ${code}: ${message}`;

    return {
      file: diagnostic.file.fileName,
      line: line + 1,
      column: character + 1,
      type,
      code,
      message,
      isDeprecation,
      fullLine,
    };
  }

  return {
    type,
    code,
    message,
    isDeprecation,
    fullLine: `${type} ${code}: ${message}`,
  };
}

function runReferencedWorkspaceChecks() {
  execSync('npm run type-check --workspaces --if-present', {
    stdio: 'inherit',
  });
}

function runTypeScriptCheck(configFile = 'tsconfig.json'): TypeScriptCheckResult {
  console.log(chalk.blue(`Executando verificacao TypeScript com ${configFile}...`));

  if (!fs.existsSync(configFile)) {
    throw new Error(`Arquivo de configuracao ${configFile} nao encontrado`);
  }

  const config = ts.readConfigFile(configFile, ts.sys.readFile);
  if (config.error) {
    const diagnostic = formatDiagnostic(config.error);
    return {
      configFile,
      exitCode: 1,
      output: diagnostic.fullLine,
      errors: [diagnostic],
      warnings: [],
      deprecations: diagnostic.isDeprecation ? [diagnostic] : [],
      hasErrors: true,
      hasWarnings: false,
      hasDeprecations: diagnostic.isDeprecation,
    };
  }

  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, '.');
  const program = ts.createProgram({
    rootNames: parsed.fileNames,
    options: {
      ...parsed.options,
      noEmit: true,
    },
  });

  const diagnostics = ts.getPreEmitDiagnostics(program).map(formatDiagnostic);
  const errors = diagnostics.filter((item) => item.type === 'error');
  const warnings = diagnostics.filter((item) => item.type === 'warning');
  const deprecations = diagnostics.filter((item) => item.isDeprecation);

  return {
    configFile,
    exitCode: errors.length > 0 ? 1 : 0,
    output: diagnostics.map((item) => item.fullLine).join('\n'),
    errors,
    warnings,
    deprecations,
    hasErrors: errors.length > 0,
    hasWarnings: warnings.length > 0,
    hasDeprecations: deprecations.length > 0,
  };
}

function displayResults(results: TypeScriptCheckResult) {
  const { configFile, errors, warnings, deprecations, exitCode } = results;

  console.log(chalk.blue(`\nResultados para ${configFile}:`));
  console.log(chalk.gray(`Codigo de saida: ${exitCode}`));

  if (errors.length > 0) {
    console.log(chalk.red(`\n${errors.length} erro(s) encontrado(s):`));
    errors.forEach((error, index) => {
      if (error.file) {
        console.log(
          chalk.red(`${index + 1}. ${error.file}(${error.line},${error.column}): ${error.message}`),
        );
      } else {
        console.log(chalk.red(`${index + 1}. ${error.message}`));
      }
    });
  }

  if (warnings.length > 0) {
    console.log(chalk.yellow(`\n${warnings.length} aviso(s) encontrado(s):`));
    warnings.forEach((warning, index) => {
      if (warning.file) {
        console.log(
          chalk.yellow(
            `${index + 1}. ${warning.file}(${warning.line},${warning.column}): ${warning.message}`,
          ),
        );
      } else {
        console.log(chalk.yellow(`${index + 1}. ${warning.message}`));
      }
    });
  }

  if (deprecations.length > 0) {
    console.log(chalk.magenta(`\n${deprecations.length} codigo(s) obsoleto(s) detectado(s):`));
    deprecations.forEach((dep, index) => {
      if (dep.file) {
        console.log(
          chalk.magenta(`${index + 1}. ${dep.file}(${dep.line},${dep.column}): ${dep.message}`),
        );
      } else {
        console.log(chalk.magenta(`${index + 1}. ${dep.message}`));
      }
    });
  }
}

function main() {
  console.log(chalk.yellow('Iniciando verificacao TypeScript completa...\n'));

  try {
    runReferencedWorkspaceChecks();

    const configArgIndex = process.argv.indexOf('--config');
    const configFile = configArgIndex >= 0 ? process.argv[configArgIndex + 1] : 'tsconfig.json';

    if (!configFile) {
      throw new Error('Informe um arquivo de configuracao valido com --config.');
    }

    const result = runTypeScriptCheck(configFile);
    displayResults(result);

    console.log(chalk.blue('\n' + '='.repeat(50)));
    console.log(chalk.blue('RESUMO'));
    console.log(chalk.blue('='.repeat(50)));

    const totalErrors = result.errors.length;
    const totalWarnings = result.warnings.length;
    const totalDeprecations = result.deprecations.length;
    const hasCriticalIssues = result.hasErrors || result.hasDeprecations;

    console.log(chalk.gray(`Configuracao verificada: ${result.configFile}`));
    console.log(chalk.red(`Total de erros: ${totalErrors}`));
    console.log(chalk.yellow(`Total de avisos: ${totalWarnings}`));
    console.log(chalk.magenta(`Total de codigos obsoletos: ${totalDeprecations}`));

    if (hasCriticalIssues) {
      console.log(chalk.red('\nVERIFICACAO FALHOU'));
      console.log(chalk.red('Motivo: Erros TypeScript ou codigo obsoleto detectado'));
      process.exit(1);
    }

    console.log(chalk.green('\nVERIFICACAO APROVADA'));
    console.log(chalk.green('Nenhum erro critico ou codigo obsoleto encontrado'));
    process.exit(0);
  } catch (error) {
    console.error(chalk.red('\nErro durante a verificacao:'));
    console.error(chalk.red(error instanceof Error ? error.message : String(error)));
    process.exit(1);
  }
}

main();
