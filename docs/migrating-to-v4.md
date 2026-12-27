# Migrating to 4.0

4.0 puts every option in one object, and its types match what TMDB really sends. The compiler points at nearly everything below. **Check [Behaviour](#behaviour) by hand.**

## One options object

`append`, `language`, and the request settings used to be separate arguments. They are now one object, always last.

```ts
// 3.x
await tmdb.movies.details(550, ["credits"], "en-US", { timeoutMs: 5_000 });
await tmdb.search.movies({ query: "Alien" }, { signal });
await tmdb.tvSeasons.details(season, undefined, { language: "en-US" });
```

```ts
const signal = AbortSignal.timeout(10_000);
const season = { tvShowID: 1396, seasonNumber: 1 };

await tmdb.movies.details(550, {
  append: ["credits"],
  language: "en-US",
  timeoutMs: 5_000,
});
await tmdb.search.movies({ query: "Alien", signal });
await tmdb.tvSeasons.details(season, { language: "en-US" });
```

`headers`, `query`, and `cacheKey` are gone from single calls. 3.x accepted `query` and ignored it. Use [`tmdb.request()`](./requests.md#paths-without-a-method) when you need them.

## Client settings

Settings moved out of `client`:

```ts
// 3.x
new TMDB({ accessToken, client: { timeoutMs: 10_000, retry: { maxAttempts: 2 } } });
```

```ts
import { TMDB } from "@api-wrappers/tmdb-wrapper";

const accessToken = process.env.TMDB_ACCESS_TOKEN;
new TMDB({ accessToken, timeoutMs: 10_000, retry: { maxAttempts: 2 } });
```

If you passed `language: "en-US"` everywhere, set `language` here once.

`createHttpClient()`, `createClientBundle()`, `TMDBApiClient`, and `tmdb.http` are gone. `TMDB` sends requests itself, through `tmdb.request()`. To load only some endpoint groups, see [Smaller bundles](./requests.md#smaller-bundles).

## Methods

| 3.x | 4.0 |
|---|---|
| `tvShows.season(...)` | `tvSeasons.details({ tvShowID, seasonNumber })` |
| `people.externalId(id)` | `people.externalIds(id)` |
| `people.translation(id)` | `people.translations(id)` |
| `movies.addRating(id, { value: 8 })` | `movies.addRating(id, 8)`, and the same for shows and episodes |
| `authentication.createSessionWithLogin(body)` | `authentication.validateTokenWithLogin(body)`, which is what it did: it approves the token |
| `authentication.createSession({ request_token })` | `authentication.createSession(request_token)`, and the same for the other session methods |
| `lists.create(body, sessionId)` | `lists.create(body, { session_id })`, and the same for the other list methods |
| `lists.addMovie(id, { media_id }, sessionId)` | `lists.addMovie(id, movieId, { session_id })` |

With `sessionId` on the client, or [`withSession()`](./authentication.md#signing-in-a-user), you can leave `session_id` out.

## Images

| 3.x | 4.0 |
|---|---|
| `getFullImagePath(TMDB_IMAGE_BASE_URL, ImageSizes.W500, path)` | `imageUrl(path, "w500")` |
| `formImage(image, ImageSizes.W500)` | `imageUrl(image.file_path, "w500")` |
| `ImageSizes`, `PosterSizes`, and similar | `IMAGE_SIZES` |

`imageUrl()` accepts an empty path and returns `null` for it. It does not change the file extension.

## Filters

`discover` filters accept lists: `with_genres: [28, 12]` for both, `{ or: [28, 12] }` for either. Strings such as `"28,12"` still work.

## Types

Types were checked against real responses, and several were wrong in 3.x:

| | 3.x | 4.0 |
|---|---|---|
| `tvShows.recommendations()` | Movies | Shows |
| `tvShows.alternativeTitles()` | `titles` | `results` |
| `tvShows.keywords()` | `keywords` | `results` |
| `tvSeasons.images()` | Every kind of image | `posters` only |
| `tvEpisodes.images()` | Every kind of image | `stills` only |
| `search.keywords()` ids | `string` | `number` |
| `air_date`, `still_path`, `runtime`, and others | Always set | `null` when TMDB has none |

Country maps such as `watchProviders().results` can be missing a country, so read them with `results.GB?.link`.

Many result types were the same page with a different name:

| 3.x | 4.0 |
|---|---|
| `PopularMovies`, `TopRatedMovies`, `SimilarMovies`, `MovieDiscoverResult`, `Search<Movie>` | `Page<Movie>` |
| `PopularTvShowResult`, `TopRatedTvShowResult`, `SimilarTvShow`, `TvShowDiscoverResult` | `Page<TV>` |
| `MoviesPlayingNow`, `UpcomingMovies` | `DatedMoviePage` |
| `MultiSearchResult` | `MediaResult` |
| `AppendToResponseMovieKey` and similar | `keyof MovieAppends` and similar |
| `MovieQueryOptions`, `TvShowQueryOptions` | `DiscoverMovieOptions`, `DiscoverTvOptions` |
| `RequestConfig` | `TMDBRequestOptions` |
| `ReleaseDateType` | `RELEASE_TYPES` |
| `ChangeEndpoint` | `ChangesEndpoint` |

For anything else, `Awaited<ReturnType<TMDB["movies"]["credits"]>>` gives the result of a method.

`csv()` and `withQuery()` are no longer exported. `find.byId()` no longer lists the `freebase_mid`, `freebase_id`, and `tvrage_id` sources, which TMDB dropped.

## Behaviour

- **Missing credentials throw in `new TMDB()`**, not on the first request. So does a key passed as a token, or the reverse.
- When both credentials are set, only the token is sent. 3.x also put the key in the URL.
- Creating, adding, and rating are sent once. 3.x repeated them on a 503, which could create a list three times.
- Requests are limited to 40 a second and 20 at once, shared by every client in the process. Set `rateLimit: false` for the old behaviour.
- Error messages end with TMDB's explanation. Failures have their own classes, such as `NotFoundError` and `AuthError`, which extend `ApiError`. See [Error Handling](./error-handling.md).
- Plugins follow the [api-core 2.0 rules](https://github.com/Api-Wrappers/api-core/blob/main/docs/guides/migrating-to-v2.md).
