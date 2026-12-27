---
"@api-wrappers/tmdb-wrapper": major
---

One options object per call, types that match real TMDB responses, and errors that say what went wrong. See `docs/migrating-to-v4.md` for every breaking change.

- `append`, `language`, `signal`, and `timeoutMs` now share one options object: `movies.details(550, { append: ["credits"], language: "en-US" })`. The result has exactly what you append.
- The client takes a default `language`, `region`, and session. `withSession()` gives a client that acts for one user.
- Every type was checked against real responses. TV recommendations are shows, and fields that TMDB leaves empty are `null` in the types too.
- Errors include TMDB's explanation, and `getTMDBStatusCode()` gives its code. Missing or swapped credentials are reported by the constructor.
- Creating, adding, and rating are no longer repeated after a failed response, and the API key stays out of the URL when a token is set.
- Requests stay within TMDB's rate limit by default.
- New: `paginatePages()`, `tvSeasons.many()`, `find.byImdbId()`, `find.byTvdbId()`, `imageUrl()` with sizes per kind of image, `{ or: [...] }` filters, `isMovie()`, `isTv()`, `isPerson()`, `authentication.getApprovalUrl()`, `request()`, and caching. All 152 v3 operations are covered, with every documented parameter.
- Endpoint groups can be imported one at a time for smaller bundles.
