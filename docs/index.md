# Documentation

```ts
import { TMDB } from "@api-wrappers/tmdb-wrapper";

const tmdb = new TMDB(process.env.TMDB_ACCESS_TOKEN!);

const movie = await tmdb.movies.details(550, { append: ["credits", "videos"] });
const search = await tmdb.search.movies({ query: "Fight Club" });
const trending = await tmdb.trending.trending("movie", "day");
```

| | |
|---|---|
| [Authentication](./authentication.md) | Credentials, signing in users, and fixing rejected credentials |
| [Requests](./requests.md) | Options, defaults, paging, filters, time limits, retries, caching, and testing |
| [Endpoints](./endpoints.md) | Every method |
| [Examples](./examples.md) | Detail pages, discovery, seasons, watchlists, and providers |
| [Images](./image-utilities.md) | Image URLs and sizes |
| [Error Handling](./error-handling.md) | Error types and TMDB's own codes |
| [Runtime Support](./runtime-support.md) | Node.js, Bun, browsers, and module formats |
| [Migrating to 4.0](./migrating-to-v4.md) | Every breaking change |
| [Contribution Ideas](./contributing-ideas.md) | Good places to start |
