# Error Handling

Failed requests throw errors that keep the HTTP status and TMDB's explanation. Check them with guards, which also work when two copies of the library are installed.

```ts
import {
  getTMDBStatusCode,
  isApiError,
  isAuthError,
  isNotFoundError,
  isRateLimitError,
  isTimeoutError,
} from "@api-wrappers/tmdb-wrapper";

try {
  await tmdb.movies.details(550);
} catch (error) {
  if (isNotFoundError(error)) {
    console.log("No such movie");
  } else if (isAuthError(error)) {
    console.error("Check TMDB_ACCESS_TOKEN");
  } else if (isRateLimitError(error)) {
    console.warn(`Rate limited, retry in ${error.retryAfterMs ?? "a few"} ms`);
  } else if (isTimeoutError(error)) {
    console.warn("TMDB took too long");
  } else if (isApiError(error)) {
    console.error(error.status, getTMDBStatusCode(error), error.message);
  } else {
    throw error;
  }
}
```

| Error | When | Extra |
|---|---|---|
| `AuthError` | TMDB rejected the credentials or the session, or the constructor was given none | `status` |
| `NotFoundError` | TMDB answered 404 | `status` |
| `RateLimitError` | TMDB answered 429 and the retries ran out | `retryAfterMs` |
| `ApiError` | Any other failed response. The errors above extend it. | `status`, `responseBody` |
| `TimeoutError` | `timeoutMs` or `deadlineMs` ran out | |

`isApiCoreError()` matches all of them. A network failure is the error `fetch` threw, and a cancelled call throws your signal's reason.

`getTMDBStatusCode()` gives TMDB's own code, which says more than the HTTP status. [TMDB lists them all](https://developer.themoviedb.org/docs/errors).

See [Authentication](./authentication.md#credentials-are-rejected) when credentials are rejected, and [Requests](./requests.md#retries) for what is retried.
