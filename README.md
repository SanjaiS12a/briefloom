# Briefloom

A local-first document briefing tool for developers. Briefloom extracts key sentences from plain text without a network connection and optionally generates concise summaries through the Claude API.

## Quick start

Requires Node.js 20 or newer. No third-party packages are needed.

```sh
node src/cli.js examples/meeting.txt
node src/cli.js examples/meeting.txt --count 2
npm test
```

Pipe text into the CLI with `node src/cli.js -`. Use `--help` for usage.

## Optional Claude integration

Set `ANTHROPIC_API_KEY` in your environment, then run

```sh
node src/cli.js examples/meeting.txt --claude
```

Set `CLAUDE_MODEL` to override the default model ID. Claude mode sends the document to Anthropic and may incur API charges. Local mode keeps text on your machine. Never commit API keys.

## How it works

Local mode ranks sentences using word frequency and returns the highest-ranked sentences in their original order. It is designed for straightforward English prose and does not infer meaning. Claude mode requests a bullet-point summary from the Messages API.

## Project structure

- `src/brief.js` contains the local summarizer and optional API client.
- `src/cli.js` provides the command-line interface.
- `test/` contains automated tests using the Node.js test runner.
- `examples/` contains sample input.
- `docs/` contains the Briefloom Labs portfolio website and shared local summarizer.

The portfolio is published from `docs/` using GitHub Pages. Open `docs/index.html` locally to preview the site.

Run `npm test` to verify changes. The API tests use a simulated response and do not require credentials.
