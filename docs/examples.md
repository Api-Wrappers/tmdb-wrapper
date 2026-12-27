# Examples

Each example uses this client:

```ts
import { TMDB } from "@api-wrappers/tmdb-wrapper";

const tmdb = new TMDB({
  accessToken: process.env.TMDB_ACCESS_TOKEN,
  language: "en-US",
});
```

## A movie page in one request

```ts
import { imageUrl } from "@api-wrappers/tmdb-wrapper";

const movie = await tmdb.movies.details(603, {
  append: ["credits", "videos", "release_dates", "recommendations"],
});

const page = {
  title: movie.title,
  poster: imageUrl(movie.poster_path, "w500"),
  cast: movie.credits.cast.slice(0, 5).map((person) => person.name),
  trailer: movie.videos.results.find(
    (video) => video.site === "YouTube" && video.type === "Trailer",
  )?.key,
  certification: movie.release_dates.results
    .find((country) => country.iso_3166_1 === "US")
    ?.release_dates.find((release) => release.certification)?.certification,
  next: movie.recommendations.results.map((other) => other.title),
};
```

## Every season of a show

`many()` loads up to 20 seasons per request:

```ts
const show = await tmdb.tvShows.details(1396);
const seasons = await tmdb.tvSeasons.many(
  show.id,
  show.seasons.map((season) => season.season_number),
);

for (const season of seasons) {
  console.log(season.name, season.episodes.length);
}
```

## One episode

```ts
const episode = await tmdb.tvEpisodes.details(
  { tvShowID: 1396, seasonNumber: 5, episodeNumber: 14 },
  { append: ["credits"] },
);

console.log(episode.name, episode.air_date, episode.credits.guest_stars.length);
```

## Search everything

```ts
import { isMovie, isPerson, isTv } from "@api-wrappers/tmdb-wrapper";

const { results } = await tmdb.search.multi({ query: "Blade Runner" });

const movies = results.filter(isMovie).map((movie) => movie.title);
const shows = results.filter(isTv).map((show) => show.name);
const people = results.filter(isPerson).map((person) => person.name);
```

## Look up an IMDb or TheTVDB id

```ts
const { movie_results } = await tmdb.find.byImdbId("tt0137523");
const { tv_results } = await tmdb.find.byTvdbId(81189);
```

## Discover what is on a streaming service

```ts
const { results: providers } = await tmdb.watchProviders.movie({
  watch_region: "GB",
});
const netflix = providers.find((provider) => provider.provider_name === "Netflix");

if (netflix) {
  const { results } = await tmdb.discover.movie({
    with_watch_providers: netflix.provider_id,
    watch_region: "GB",
    with_genres: { or: [28, 12] },
    "vote_count.gte": 500,
    sort_by: "vote_average.desc",
  });
  console.log(results.map((movie) => movie.title));
}
```

## Where to watch a title

The data comes from JustWatch, and TMDB requires you to credit them.

```ts
import { imageUrl } from "@api-wrappers/tmdb-wrapper";

const { results } = await tmdb.movies.watchProviders(603);
const streaming = results.GB?.flatrate?.map((provider) => ({
  name: provider.provider_name,
  logo: imageUrl(provider.logo_path, "w92"),
}));
```

## Movies out on disc this month

```ts
import { RELEASE_TYPES } from "@api-wrappers/tmdb-wrapper";

const { results } = await tmdb.discover.movie({
  region: "US",
  with_release_type: RELEASE_TYPES.physical,
  "release_date.gte": "2026-01-01",
  "release_date.lte": "2026-01-31",
});
```

## A user's watchlist

See [Signing in a user](./authentication.md#signing-in-a-user) for the session.

```ts
import { paginatePages } from "@api-wrappers/tmdb-wrapper";

const user = tmdb.withSession({ sessionId: "..." });
const accountId = 12345; // The user's id on TMDB

await user.account.addToWatchlist(accountId, {
  media_type: "movie",
  media_id: 603,
  watchlist: true,
});

for await (const movie of paginatePages((page) =>
  user.account.watchlistMovies(accountId, { page }),
)) {
  console.log(movie.title);
}
```

## Cancel an outdated search

```ts
let current: AbortController | undefined;

async function search(query: string) {
  current?.abort();
  current = new AbortController();
  return tmdb.search.movies({ query, signal: current.signal });
}
```
