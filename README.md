<h1 align="center">@api-wrappers/tmdb-wrapper</h1>

<p align="center">
  A typed TypeScript client for the whole TMDB v3 API.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@api-wrappers/tmdb-wrapper"><img alt="npm version" src="https://img.shields.io/npm/v/@api-wrappers/tmdb-wrapper"></a>
  <a href="https://github.com/Api-Wrappers/tmdb-wrapper/blob/main/LICENSE"><img alt="license" src="https://img.shields.io/npm/l/@api-wrappers/tmdb-wrapper"></a>
  <a href="https://github.com/Api-Wrappers/tmdb-wrapper/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/Api-Wrappers/tmdb-wrapper/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://github.com/Api-Wrappers/tmdb-wrapper/stargazers"><img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/api-wrappers/tmdb-wrapper"></a>
</p>

Get movies, TV shows, people, images, and watch providers from [The Movie Database](https://www.themoviedb.org).

- Covers every v3 endpoint, and is checked against TMDB's schema every week.
- Types are tested against real responses.
- Loads related data in one request, and the result's type matches.
- Stays within TMDB's rate limit, and retries failed reads.

> Upgrading from 3.x? See [Migrating to 4.0](./docs/migrating-to-v4.md).

## Install

```bash
npm install @api-wrappers/tmdb-wrapper
```

Works with Node.js 22 or newer, and Bun. For browsers, see [Authentication](./docs/authentication.md#in-a-browser).

## Quick start

Copy your **API Read Access Token** from [TMDB's API settings](https://www.themoviedb.org/settings/api).

```ts
import { imageUrl, TMDB } from "@api-wrappers/tmdb-wrapper";

const tmdb = new TMDB(process.env.TMDB_ACCESS_TOKEN!);

const { results } = await tmdb.movies.popular();

for (const movie of results) {
  console.log(movie.title, movie.release_date, imageUrl(movie.poster_path, "w342"));
}
```

An API key works too: `new TMDB({ apiKey: "..." })`.

## Load everything in one request

The result has exactly what you `append`:

```ts
const movie = await tmdb.movies.details(550, {
  append: ["credits", "videos", "watch/providers"],
});

console.log(movie.credits.cast[0]?.name);
console.log(movie.videos.results.find((video) => video.type === "Trailer")?.key);
```

Whole seasons, up to 20 per request:

```ts
const seasons = await tmdb.tvSeasons.many(1396, [1, 2, 3, 4, 5]);
```

## Search and discover

```ts
import { isMovie, paginatePages } from "@api-wrappers/tmdb-wrapper";

const { results } = await tmdb.search.multi({ query: "Blade Runner" });
const movies = results.filter(isMovie);

const wellRated = paginatePages(
  (page) =>
    tmdb.discover.movie({
      with_genres: { or: [28, 12] },
      "vote_average.gte": 7.5,
      sort_by: "vote_average.desc",
      page,
    }),
  { maxItems: 100 },
);
for await (const movie of wellRated) {
  console.log(movie.title);
}
```

## Set it once

```ts
import { createCachePlugin, TMDB } from "@api-wrappers/tmdb-wrapper";

const tmdb = new TMDB({
  accessToken: process.env.TMDB_ACCESS_TOKEN,
  language: "en-GB",
  region: "GB",
  timeoutMs: 10_000,
  plugins: [createCachePlugin({ ttlMs: 60_000 })],
});
```

`language`, `timeoutMs`, `signal`, and more can also be set on a single call. See [Requests](./docs/requests.md).

## Errors

```ts
import { isNotFoundError, isRateLimitError } from "@api-wrappers/tmdb-wrapper";

try {
  await tmdb.movies.details(550);
} catch (error) {
  if (isNotFoundError(error)) console.log("No such movie");
  else if (isRateLimitError(error)) console.log(error.retryAfterMs);
  else throw error;
}
```

Errors keep the HTTP status and TMDB's explanation. See [Error Handling](./docs/error-handling.md).

## Docs

| | |
|---|---|
| [Authentication](./docs/authentication.md) | Credentials, signing in users, and fixing rejected credentials |
| [Requests](./docs/requests.md) | Options, defaults, paging, filters, time limits, retries, caching, and testing |
| [Endpoints](./docs/endpoints.md) | Every method |
| [Examples](./docs/examples.md) | Detail pages, discovery, seasons, watchlists, and providers |
| [Scripts](./examples/README.md) | Examples you can run |
| [Images](./docs/image-utilities.md) | Image URLs and sizes |
| [Error Handling](./docs/error-handling.md) | Error types and TMDB's own codes |
| [Runtime Support](./docs/runtime-support.md) | Node.js, Bun, browsers, and module formats |
| [Migrating to 4.0](./docs/migrating-to-v4.md) | Every breaking change |
| [Roadmap](./ROADMAP.md) and [Contributing](./CONTRIBUTING.md) | |

TMDB asks apps to [credit it as the source](https://developer.themoviedb.org/docs/faq). This package is not endorsed or certified by TMDB.

Using an AI coding tool? Point it at [llms.txt](./llms.txt).

## License

MIT. See [LICENSE](./LICENSE).
