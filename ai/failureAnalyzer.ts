import fs from 'fs';
import path from 'path';
import { generateWithGemini } from './geminiClient';
import { ensureDir, fileExists, readTextFile } from '../src/utils/fileUtils';
import { logger } from '../src/utils/logger';

interface PlaywrightErrorInfo {
  readonly message?: string;
  readonly stack?: string;
}

interface PlaywrightResult {
  readonly status?: string;
  readonly duration?: number;
  readonly error?: PlaywrightErrorInfo;
  readonly errors?: readonly PlaywrightErrorInfo[];
}

interface PlaywrightTestEntry {
  readonly projectName?: string;
  readonly results?: readonly PlaywrightResult[];
}

interface PlaywrightSpec {
  readonly title?: string;
  readonly file?: string;
  readonly line?: number;
  readonly tests?: readonly PlaywrightTestEntry[];
}

interface PlaywrightSuite {
  readonly title?: string;
  readonly specs?: readonly PlaywrightSpec[];
  readonly suites?: readonly PlaywrightSuite[];
}

interface PlaywrightJsonReport {
  readonly suites?: readonly PlaywrightSuite[];
}

interface FailureSummary {
  readonly title: string;
  readonly location: string;
  readonly project: string;
  readonly status: string;
  readonly errorMessage: string;
}

function collectFailures(
  suites: readonly PlaywrightSuite[] | undefined,
  parentTitle: string = ''
): FailureSummary[] {
  if (!suites) {
    return [];
  }

  const failures: FailureSummary[] = [];

  for (const suite of suites) {
    const suitePrefix = suite.title ? `${parentTitle}${suite.title} > ` : parentTitle;

    for (const spec of suite.specs ?? []) {
      const fullTitle = `${suitePrefix}${spec.title ?? 'Unnamed spec'}`;
      const location = `${spec.file ?? 'unknown'}:${spec.line ?? 0}`;

      for (const testEntry of spec.tests ?? []) {
        const lastResult = testEntry.results?.[testEntry.results.length - 1];
        const status = lastResult?.status ?? 'unknown';

        if (status === 'failed' || status === 'timedOut' || status === 'interrupted') {
          const primaryError =
            lastResult?.error?.message ??
            lastResult?.errors?.[0]?.message ??
            lastResult?.error?.stack ??
            'No error message captured';

          failures.push({
            title: fullTitle,
            location,
            project: testEntry.projectName ?? 'default',
            status,
            errorMessage: primaryError.slice(0, 1500),
          });
        }
      }
    }

    failures.push(...collectFailures(suite.suites, suitePrefix));
  }

  return failures;
}

async function analyzeFailures(): Promise<void> {
  const resultsPath = path.resolve(process.cwd(), 'test-results/results.json');
  const outputPath = path.resolve(process.cwd(), 'test-results/ai-failure-analysis.md');

  if (!fileExists(resultsPath)) {
    throw new Error(
      `Playwright JSON report not found at ${resultsPath}. Run Playwright tests first.`
    );
  }

  const rawReport = readTextFile(resultsPath);
  const report = JSON.parse(rawReport) as PlaywrightJsonReport;
  const failures = collectFailures(report.suites);

  if (failures.length === 0) {
    logger.info('No test failures found in test-results/results.json.', 'FailureAnalyzer');
    return;
  }

  logger.info(
    `Analyzing ${failures.length} failed test(s) with Gemini AI...`,
    'FailureAnalyzer'
  );

  const prompt = [
    'Analyze the following Playwright TypeScript test failures from the GeminiQA framework (target: https://automationexercise.com/).',
    'For each failure, provide:',
    '1. Likely root cause (locator issue, async/timing race, data/assertion mismatch, or environment/network issue).',
    '2. Concrete TypeScript fix using Playwright web-first assertions and accessible locators (never recommend waitForTimeout).',
    '3. Whether it looks like an application defect or test automation issue.',
    '',
    'Failures JSON:',
    JSON.stringify(failures, null, 2),
  ].join('\n');

  const analysis = await generateWithGemini({
    prompt,
    systemInstruction:
      'You are a Principal SDET specializing in Playwright TypeScript root-cause analysis. Be concise, specific, and accurate.',
  });

  ensureDir(path.dirname(outputPath));
  fs.writeFileSync(outputPath, analysis, 'utf-8');
  logger.info(`AI failure analysis saved to ${outputPath}`, 'FailureAnalyzer');
  console.log('\n' + analysis);
}

analyzeFailures().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  logger.error(message, 'FailureAnalyzer');
  process.exit(1);
});
