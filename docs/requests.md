# Requests

## Arguments

Ids come first. Everything optional goes in one object at the end: TMDB's own parameters under TMDB's names, next to the request settings.

```ts
await tmdb.movies.details(550, {
  language: "de-DE",
  timeoutMs: 5_000,
});
```

| Request setting | |
|---|---|
| `signal` | Cancels the call. It rejects with the signal's reason. |
| `timeoutMs` | Limit for each attempt |
| `deadlineMs` | Limit for the whole call, with queueing and retries |
| `cache` | See [Caching](#caching) |
| `tags` | Labels for plugins, such as clearing cache entries by tag |

## Load more in one request

`append` adds related data to a `details()` call, up to 20 entries. The result has exactly what you asked for.

```ts
const movie = await tmdb.movies.details(550, {
  append: ["credits", "release_dates", "watch/providers"],
});

movie.credits.cast[0]?.name;
movie["watch/providers"].results.GB?.flatrate;
```

## Client settings

```ts
import { TMDB } from "@api-wrappers/tmdb-wrapper";

const tmdb = new TMDB({
  accessToken: process.env.TMDB_ACCESS_TOKEN,
  language: "en-GB",
  region: "GB",
  timeoutMs: 10_000,
});
```

| Option | Default | |
|---|---|---|
| `accessToken`, `apiKey`, `baseUrl` | | See [Authentication](./authentication.md) |
| `language` | TMDB's, which is `en-US` | Used by every method that takes a language, except `images()` |
| `region` | none | Used by every method that takes a region |
| `sessionId`, `guestSessionId` | none | See [Signing in a user](./authentication.md#signing-in-a-user) |
| `timeoutMs`, `deadlineMs` | none | As above, for every call |
| `retry` | 3 attempts, from 300 ms, doubling | Merged over the default |
| `rateLimit` | 40 a second, 20 at once | Merged over the default |
| `plugins` | none | [api-core plugins](https://github.com/Api-Wrappers/api-core/blob/main/docs/guides/plugins.md) |
| `defaultHeaders`, `logger`, `fetch`, `transport` | | Passed to [api-core](https://github.com/Api-Wrappers/api-core) |

Options in a call win over the client's. `images()` skips the default language because TMDB then hides every image in another language, and those without text.

## Paging

`paginatePages()` loops over every item, and loads pages as they are needed:

```ts
import { paginatePages } from "@api-wrappers/tmdb-wrapper";

const alien = paginatePages(
  (page) => tmdb.search.movies({ query: "Alien", page }),
  { maxItems: 100 },
);
for await (const movie of alien) {
  console.log(movie.title);
}

// Whole pages
for await (const page of paginatePages((page) => tmdb.tvShows.popular({ page })).pages()) {
  console.log(page.page, page.results.length);
}
```

It stops at page 500. TMDB refuses anything higher, even when `total_pages` says there is more.

## Filters

A list means all of them, and `or` means any of them:

```ts
await tmdb.discover.movie({
  with_genres: [28, 12],
  with_watch_providers: { or: [8, 9] },
  watch_region: "GB",
  "vote_count.gte": 500,
  sort_by: "vote_average.desc",
});
```

## Retries

Reads and deletes are tried 3 times when the network fails, or on a 429 or 5xx response. TMDB's `Retry-After` is respected. Anything that creates or changes data is sent once, because a failed response does not prove that nothing happened.

`retry: { maxAttempts: 1 }` turns retries off.

## Rate limit

TMDB allows about 40 requests a second from one IP address, so all clients in a process share one limiter. Options in `rateLimit` give that client a limiter of its own, and `false` turns it off.

## Caching

Responses are not cached unless you add the plugin:

```ts
import { createCachePlugin, TMDB } from "@api-wrappers/tmdb-wrapper";

const HOUR = 3_600_000;

const tmdb = new TMDB({
  accessToken: process.env.TMDB_ACCESS_TOKEN,
  plugins: [createCachePlugin({ ttlMs: HOUR })],
});

// These rarely change, so keep them for longer.
const { genres } = await tmdb.genre.movies({ cache: { ttlMs: 24 * HOUR } });
const configuration = await tmdb.configuration.getCurrent({
  cache: { ttlMs: 24 * HOUR },
});

// Skip the cache for what a user can change.
const watchlist = await tmdb.account.watchlistMovies(1, {
  cache: false,
  session_id: "...",
});
```

Identical requests made at the same time share one response. Entries are kept in memory unless you pass a `store`.

## Paths without a method

`request()` reaches any v3 path, with the same credentials, limits, retries, and errors:

```ts
const movie = await tmdb.request<{ title: string }>("/movie/550", {
  query: { language: "de-DE" },
});
```

It does not add the client's default language, region, or session.

## Smaller bundles

`TMDB` includes every endpoint group. Import groups one at a time to leave out the rest:

```ts
import {
  MoviesEndpoint,
  SearchEndpoint,
  TMDBHttpClient,
} from "@api-wrappers/tmdb-wrapper";

const http = new TMDBHttpClient({ baseUrl: "https://example.com/api/tmdb" });
const movies = new MoviesEndpoint(http);
const search = new SearchEndpoint(http);
```

## Shutting down

Call `dispose()` when you no longer need a client, so its plugins can clean up.

## Testing your app

Pass a `transport` to answer without the network:

```ts
import { TMDB } from "@api-wrappers/tmdb-wrapper";

const tmdb = new TMDB({
  accessToken: "test",
  rateLimit: false,
  transport: {
    execute: async (request) =>
      request.url.endsWith("/movie/550")
        ? Response.json({ id: 550, title: "Fight Club" })
        : Response.json({ status_code: 34 }, { status: 404 }),
  },
});
```
