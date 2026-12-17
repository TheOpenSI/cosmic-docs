import format from '@commitlint/format';
import type { FormatOptions, Formatter, FormattableReport } from '@commitlint/types';

const messages: Record<string, string> = {
	'type-enum': 'use one of the allowed types: build, chore, ci, docs, feat, fix, init, perf, refactor, revert, style, test',
	'type-empty': 'start with a lowercase type, e.g. "feat: add login"',
	'subject-empty': 'start with a type (e.g. "feat: add login") or use the merged-commit format "<JIRA ticket title> [COSMIC-NNN] (#PR)"',
	'subject-case': 'start the description with a lowercase word, e.g. "feat: add login"',
	'subject-full-stop': 'remove the trailing period from the description',
	'scope-case': 'write the scope in lowercase',
	'body-leading-blank': 'leave a blank line before the commit body',
	'footer-leading-blank': 'leave a blank line before the commit footers',
};

const formatter: Formatter = (report: FormattableReport, options: FormatOptions) => {
	for (const result of report.results ?? []) {
		for (const problem of [...(result.errors ?? []), ...(result.warnings ?? [])]) {
			problem.message = messages[problem.name] ?? problem.message;
		}
	}
	const output = format(report, options);
	const valid = (report as FormattableReport & { valid?: boolean }).valid;
	return valid ? output : `${output}\nSee docs/conventions/GIT.md for the commit message conventions.`;
};

export default formatter;