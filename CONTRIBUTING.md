# Contributing

Thank you for helping improve `@api-wrappers/tmdb-wrapper`.

This project is a TypeScript wrapper around TMDB API v3. Contributions should keep the public API predictable, documented, and easy to use from Bun or Node projects.

## Before You Start

- Check existing issues and pull requests to avoid duplicate work.
- For new endpoint coverage, link to the relevant TMDB API documentation in the issue or PR.
- Do not make broad coverage claims unless the source and tests prove them.
- Avoid public API changes unless they fix a clear bug or are discussed first.

## Local Setup

```bash
bun install
```

Run the full local validation before opening a PR:

```bash
bun run verify
```

`bun run verify` runs the linter, typecheck, tests, documentation checks, build, and package checks, then installs the packed package in an empty project and runs it.

Two more checks use the network. CI runs them every week:

- `bun run test:api` compares the endpoints with TMDB's published schema.
- `bun run test:live` checks the types against real responses. It needs `TMDB_ACCESS_TOKEN`.

## Development Workflow

1. Create a focused branch.
2. Make the smallest useful change.
3. Add or update tests when behavior changes.
4. Update README or docs when usage, options, endpoint coverage, or examples change.
5. Run the validation commands above.
6. Open a pull request and fill out the template.

## Code Style

- Keep TypeScript strict.
- Do not use `any`; prefer existing exported types, `unknown`, generics, or narrower local interfaces.
- Prefer `const` functions for new local helpers.
- Keep endpoint methods grouped by TMDB resource area.
- Take one options object as the last argument, with TMDB's own parameter names.
- Send requests with `this.http.send()`. It turns options into query parameters and adds the client's defaults.
- Keep formatting compatible with Biome by running `bun run lint:fix` when needed.

## Endpoint Contributions

When adding or fixing an endpoint:

1. Add or update the types in `src/types`.
2. Add the method to the matching file in `src/endpoints`, with a one-line comment.
3. Add the call to `tests/operations.ts`, with every option it takes.
4. Add a sample to `live/samples.ts` if the endpoint is public.
5. Run `bun run docs:endpoints`, `bun run test:api`, and `bun run test:live`.

## Documentation Contributions

Documentation changes are welcome on their own. Useful docs PRs include:

- clearer README examples,
- endpoint docs with missing option details,
- error-handling examples,
- image helper examples,
- migration notes,
- troubleshooting notes,
- copy-paste app snippets.

See [docs/contributing-ideas.md](./docs/contributing-ideas.md) for beginner-friendly ideas.

## Reporting Bugs

Use the **Bug Report** issue template and include:

- package version,
- runtime and version,
- minimal code sample,
- expected behavior,
- actual behavior,
- relevant TMDB endpoint or docs link.

Do not include private TMDB tokens, API keys, or session IDs.

## Requesting Features

Use the **Feature Request** template for endpoint coverage, helper APIs, or behavior improvements. Include a proposed usage example and a TMDB docs link when the request maps to a TMDB endpoint.

## Documentation Requests

Use the **Documentation Request** template when the source works but the docs are unclear, incomplete, or missing examples.

## Security

Please read [SECURITY.md](./SECURITY.md) before reporting security-sensitive issues.

## Changelog

User-facing fixes, docs improvements, and package trust changes should be noted in [CHANGELOG.md](./CHANGELOG.md) under `Unreleased`.

For package releases, add a changeset with `bun run changeset`. After changesets reach `main`, the release workflow creates or updates the version PR. Merging that version PR leaves no pending changesets, so the next `main` run publishes the exact `package.json` version to npm with provenance and creates the matching GitHub release.

Publishing is restricted to `main` and the protected `npm` environment. npm Trusted Publishing must authorize `.github/workflows/release.yml` with the `npm` environment. Workflow reruns check the registry first and safely skip an exact version that has already been published.

## Code Of Conduct

Please read and follow [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).
