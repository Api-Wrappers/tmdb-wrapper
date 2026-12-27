# Changelog

## 4.0.1

### Patch Changes

- 4788a76: Clearer README, examples that also run from the installed package, a watch provider example, and an `llms.txt` for AI coding tools. No code changes.

## 4.0.0

### Major Changes

- 00c80fc: One options object per call, types that match real TMDB responses, and errors that say what went wrong. See `docs/migrating-to-v4.md` for every breaking change.
  
  - `append`, `language`, `signal`, and `timeoutMs` now share one options object: `movies.details(550, { append: ["credits"], language: "en-US" })`. The result has exactly what you append.
  - The client takes a default `language`, `region`, and session. `withSession()` gives a client that acts for one user.
  - Every type was checked against real responses. TV recommendations are shows, and fields that TMDB leaves empty are `null` in the types too.
  - Errors include TMDB's explanation, and `getTMDBStatusCode()` gives its code. Missing or swapped credentials are reported by the constructor.
  - Creating, adding, and rating are no longer repeated after a failed response, and the API key stays out of the URL when a token is set.
  - Requests stay within TMDB's rate limit by default.
  - New: `paginatePages()`, `tvSeasons.many()`, `find.byImdbId()`, `find.byTvdbId()`, `imageUrl()` with sizes per kind of image, `{ or: [...] }` filters, `isMovie()`, `isTv()`, `isPerson()`, `authentication.getApprovalUrl()`, `request()`, and caching. All 152 v3 operations are covered, with every documented parameter.
  - Endpoint groups can be imported one at a time for smaller bundles.

## 3.0.0

### Major Changes

- 62d4a0f: Require Node.js 22 or newer, add packed-package compatibility tests for Node.js and Bun, and correct conditional ESM/CommonJS declaration exports.

### Minor Changes

- 3ca626c: Re-export api-core error classes, type guards, and common request/response types from the TMDB wrapper entry point.
- a011419: Upgrade to `@api-wrappers/api-core` 1.1.0 and expose the shared TMDB HTTP client, client factories, injected-client support, and disposal lifecycle.

### Patch Changes

- b6992a4: Add complete TV details, TV discovery, provider logo, and endpoint timeout examples across the published documentation and runnable examples.

## 2.2.0

### Minor Changes

- Add universal RequestConfig support across all endpoint methods. Every endpoint method now accepts an optional `request` parameter for per-call overrides (headers, timeout, etc.). Shared transport client is now created once in the TMDB facade and injected into all endpoint groups.

All notable changes to `@api-wrappers/tmdb-wrapper` will be documented in this file.

This project aims to follow [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) style sections and uses package versions from `package.json`.

## Unreleased

### Added

- Added open-source trust documentation for roadmap, contribution ideas, copy-paste examples, and issue reporting.
- Added GitHub issue forms for bugs, feature requests, and documentation requests.
- Added a repository verification script that runs formatting checks, typechecking, tests, build, and a Bun package dry run.
- Added Changesets-based release automation with npm provenance and GitHub release notes.

### Changed

- Improved README positioning, practical examples, runtime support notes, and contribution links.
- Expanded package metadata and published file includes for docs, examples, license, and changelog.
- Standardized CI and release workflows around Bun validation.

## 2.1.2

Current published package version when this changelog was introduced. Earlier release notes were not maintained in this file.
