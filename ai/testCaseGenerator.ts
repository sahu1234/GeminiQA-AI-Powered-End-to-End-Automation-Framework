import fs from 'fs';
import path from 'path';
import { generateWithGemini } from './geminiClient';
import { ensureDir, readTextFile } from '../src/utils/fileUtils';
import { logger } from '../src/utils/logger';

interface CliArgs {
  readonly prompt?: string;
  readonly file?: string;
  readonly out?: string;
}

function parseArgs(argv: readonly string[]): CliArgs {
  let prompt: string | undefined;
  let file: string | undefined;
  let out: string | undefined;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = argv[i + 1];
    if (arg === '--prompt' && next) {
      prompt = next;
      i += 1;
    } else if (arg === '--file' && next) {
      file = next;
      i += 1;
    } else if (arg === '--out' && next) {
      out = next;
      i += 1;
    }
  }

  return { prompt, file, out };
}

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
}

async function generateTestCases(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));
  let featureInput = args.prompt?.trim();

  if (!featureInput && args.file) {
    featureInput = readTextFile(path.resolve(process.cwd(), args.file)).trim();
  }

  if (!featureInput) {
    throw new Error(
      'Provide a feature description via --prompt "..." or --file path/to/spec.md'
    );
  }

  logger.info('Generating test cases and draft spec with Gemini AI...', 'TestCaseGenerator');

  const prompt = [
    'Generate structured QA test cases (Positive, Negative, and Boundary) and a draft Playwright TypeScript spec for the GeminiQA framework.',
    'Target application: https://automationexercise.com/',
    '',
    'Framework conventions:',
    "- Import `{ test, expect }` from `'../../src/fixtures/testFixtures'`.",
    '- Use Page Object Model methods and accessible locators (`getByRole`, `getByLabel`, `getByPlaceholder`).',
    '- Never use `waitForTimeout()`, hardcoded credentials, or real payment details.',
    '- Mark any selectors that were not directly provided as `TODO: verify against live DOM`.',
    '',
    `Feature / Requirement:\n${featureInput}`,
  ].join('\n');

  const generated = await generateWithGemini({
    prompt,
    systemInstruction:
      'You are a Senior SDET and Playwright TypeScript Architect. Output clean Markdown with test cases followed by a TypeScript draft block.',
  });

  const fileName = args.out?.trim() || `${toSlug(featureInput) || 'generated-tests'}.md`;
  const outputPath = path.resolve(process.cwd(), 'ai/generated', fileName);
  ensureDir(path.dirname(outputPath));

  const headerNotice = [
    '> **Human Review Required:** Validate all generated assertions and verify any `TODO` selectors against the live DOM before moving tests into `tests/`.',
    '',
  ].join('\n');

  fs.writeFileSync(outputPath, `${headerNotice}${generated}\n`, 'utf-8');
  logger.info(`Draft test cases saved to ${outputPath}`, 'TestCaseGenerator');
  console.log('\n' + generated);
}

generateTestCases().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  logger.error(message, 'TestCaseGenerator');
  process.exit(1);
});
