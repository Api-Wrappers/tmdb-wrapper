# Examples

You need a read access token: see [Authentication](../docs/authentication.md). From this repository, build the package first:

```bash
export TMDB_ACCESS_TOKEN="YOUR_READ_ACCESS_TOKEN"

bun install
bun run build

bun examples/basic-usage.ts
bun examples/search-and-discover.ts
bun examples/images.ts
bun examples/where-to-watch.ts
```

In your own project, install `@api-wrappers/tmdb-wrapper` and copy a file.

| Example | Shows |
|---|---|
| [basic-usage.ts](./basic-usage.ts) | Popular movies, a movie with its credits, and errors |
| [search-and-discover.ts](./search-and-discover.ts) | Mixed search results, filters, and paging |
| [images.ts](./images.ts) | Image URLs and sizes |
| [where-to-watch.ts](./where-to-watch.ts) | Streaming services in a country, for one title and to discover more |

More snippets are in [docs/examples.md](../docs/examples.md).
