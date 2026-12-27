# Authentication

Get your credentials from [TMDB's API settings](https://www.themoviedb.org/settings/api). The page shows two, and either one works.

| On TMDB's page | Looks like | Pass it as |
|---|---|---|
| **API Read Access Token** (recommended) | Long, starts with `eyJ` | `new TMDB(token)` or `{ accessToken }` |
| **API Key** | 32 letters and digits | `{ apiKey }` |

```ts
import { TMDB } from "@api-wrappers/tmdb-wrapper";

const withToken = new TMDB(process.env.TMDB_ACCESS_TOKEN!);
const withKey = new TMDB({ apiKey: process.env.TMDB_API_KEY });
```

The token is sent in a header. The key has to go in the URL, where servers and proxies may log it, so prefer the token. When both are set, only the token is sent.

## Credentials are rejected

`new TMDB(...)` throws an `AuthError` straight away when there are no credentials, or when the key and the token are swapped. A credential TMDB refuses gives an `AuthError` on the first request. Test for that with:

```ts
import { isAuthError } from "@api-wrappers/tmdb-wrapper";

try {
  await tmdb.authentication.validateKey();
} catch (error) {
  if (!isAuthError(error)) throw error;
  console.error(error.message);
}
```

| Message | Likely cause |
|---|---|
| `TMDB needs an accessToken or an apiKey` | The environment variable is empty. Check its name, and that your `.env` file is loaded. |
| `This looks like a TMDB API key` | The API key was passed as the token. Use `{ apiKey }`. |
| `This looks like a TMDB read access token` | The token was passed as the key. Use `{ accessToken }`. |
| `Invalid API key: You must be granted a valid key.` | Part of the credential is missing, it has quotes or spaces around it, or it was replaced on TMDB's page. |
| `Authentication failed: You do not have permissions to access the service.` | The method needs a [user session](#signing-in-a-user). |

## In a browser

Anything in a browser bundle is public, credentials included. Point the client at your own server and add the credentials there:

```ts
import { TMDB } from "@api-wrappers/tmdb-wrapper";

const tmdb = new TMDB({ baseUrl: "https://example.com/api/tmdb" });
```

No credentials are needed when `baseUrl` is set. A request for `/movie/550` goes to `https://example.com/api/tmdb/movie/550`.

## Signing in a user

Accounts, lists, and ratings belong to a user and need a session.

```ts
// 1. Create a token, and send the user to TMDB to approve it.
const { request_token } = await tmdb.authentication.createRequestToken();
const url = tmdb.authentication.getApprovalUrl(
  request_token,
  "https://example.com/signed-in",
);

// 2. Once they are back, exchange it for a session. Store the id.
const { session_id } = await tmdb.authentication.createSession(request_token);

// 3. Act for that user.
const user = tmdb.withSession({ sessionId: session_id });
await user.movies.addRating(550, 9);
const { rated, favorite, watchlist } = await user.movies.accountStates(550);
```

`withSession()` is cheap and shares the connection, so a server can call it for every request. Disposing either client disposes both.

If the client only ever acts for one user, pass `sessionId` to the constructor. Every method that uses a session also accepts `session_id`, which replaces the client's.

### Guests

A guest can rate things without an account:

```ts
const { guest_session_id } = await tmdb.authentication.createGuestSession();
const guest = tmdb.withSession({ guestSessionId: guest_session_id });

await guest.movies.addRating(550, 8.5);
const rated = await tmdb.guestSessions.ratedMovies(guest_session_id);
```
