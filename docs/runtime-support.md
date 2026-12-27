# Runtime Support

| | |
|---|---|
| Node.js | 22 or newer. Tested on 22, 24, and 26. |
| Bun | Current releases |
| Browsers | Current releases, through [your own server](./authentication.md#in-a-browser) |

The package has ESM and CommonJS builds with type declarations. Every change is tested by installing the packed package in an empty project and running it with `import`, with `require`, and on Bun.

```ts
import { TMDB } from "@api-wrappers/tmdb-wrapper";
```

```js
const { TMDB } = require("@api-wrappers/tmdb-wrapper");
```
