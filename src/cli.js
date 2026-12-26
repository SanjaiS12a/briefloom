import { readFile } from 'node:fs/promises';
import { localBrief, claudeBrief } from './brief.js';

const args = process.argv.slice(2);
const usage = 'Usage: node src/cli.js <file|-> [--claude] [--count 1-20]';
try {
  if (args.includes('--help') || args.length === 0) {
    console.log(usage);
  } else {
    const file = args.shift();
    let count = 3;
    let useClaude = false;
    while (args.length) {
      const arg = args.shift();
      if (arg === '--claude') useClaude = true;
      else if (arg === '--count') count = Number(args.shift());
      else throw new Error(usage);
    }
    let input = '';
    if (file === '-') {
      process.stdin.setEncoding('utf8');
      for await (const chunk of process.stdin) input += chunk;
    } else input = await readFile(file, 'utf8');
    if (useClaude) console.log(await claudeBrief(input, { apiKey: process.env.ANTHROPIC_API_KEY, model: process.env.CLAUDE_MODEL || undefined, count }));
    else console.log(localBrief(input, count).map(s => `- ${s}`).join('\n'));
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
