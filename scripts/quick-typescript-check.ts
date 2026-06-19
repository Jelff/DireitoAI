import ts from '../node_modules/typescript/lib/typescript.js';

const chalk = {
  blue: (value: string) => value,
  gray: (value: string) => value,
  green: (value: string) => value,
  red: (value: string) => value,
};

function formatDiagnostic(diagnostic: ts.Diagnostic) {
  const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');

  if (diagnostic.file && typeof diagnostic.start === 'number') {
    const { line, character } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start);
    return `${diagnostic.file.fileName}(${line + 1},${character + 1}): error TS${
      diagnostic.code
    }: ${message}`;
  }

  return `error TS${diagnostic.code}: ${message}`;
}

function quickCheck() {
  console.log(chalk.blue('Verificacao rapida TypeScript...'));
  console.log(chalk.gray('Executando: npm run type-check --workspaces --if-present'));

  const configPath = ts.findConfigFile('.', ts.sys.fileExists, 'tsconfig.json');
  if (!configPath) {
    console.log(chalk.red('Verificacao TypeScript falhou!'));
    console.log(chalk.red('\nErros encontrados:'));
    console.log('tsconfig.json nao encontrado.');
    return false;
  }

  const configFile = ts.readConfigFile(configPath, ts.sys.readFile);
  if (configFile.error) {
    console.log(chalk.red('Verificacao TypeScript falhou!'));
    console.log(chalk.red('\nErros encontrados:'));
    console.log(formatDiagnostic(configFile.error));
    return false;
  }

  const parsed = ts.parseJsonConfigFileContent(configFile.config, ts.sys, '.');
  const program = ts.createProgram({
    rootNames: parsed.fileNames,
    options: {
      ...parsed.options,
      noEmit: true,
    },
  });

  const diagnostics = ts.getPreEmitDiagnostics(program);

  if (diagnostics.length > 0) {
    console.log(chalk.red('Verificacao TypeScript falhou!'));
    console.log(chalk.red('\nErros encontrados:'));
    diagnostics.forEach((diagnostic) => {
      console.log(formatDiagnostic(diagnostic));
    });
    return false;
  }

  console.log(chalk.green('Verificacao TypeScript passou!'));
  return true;
}

const passed = quickCheck();
process.exit(passed ? 0 : 1);
