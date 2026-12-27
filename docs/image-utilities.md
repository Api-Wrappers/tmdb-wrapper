# Images

TMDB returns image paths such as `/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg`. `imageUrl()` turns one into a URL:

```ts
import { imageUrl } from "@api-wrappers/tmdb-wrapper";

const movie = await tmdb.movies.details(550);

imageUrl(movie.poster_path, "w342"); // string | null
imageUrl(movie.backdrop_path); // full size
```

Without a path the result is `null`, so it works with fields that can be empty.

## Sizes

| Kind | Sizes |
|---|---|
| `backdrop` | `w300`, `w780`, `w1280`, `original` |
| `logo` | `w45`, `w92`, `w154`, `w185`, `w300`, `w500`, `original` |
| `poster` | `w92`, `w154`, `w185`, `w342`, `w500`, `w780`, `original` |
| `profile` | `w45`, `w185`, `h632`, `original` |
| `still` | `w92`, `w185`, `w300`, `original` |

`IMAGE_SIZES` holds this table, for example to fill a `srcset`:

```ts
import { IMAGE_SIZES, imageUrl } from "@api-wrappers/tmdb-wrapper";

const srcset = (path: string) =>
  IMAGE_SIZES.poster
    .filter((size) => size !== "original")
    .map((size) => `${imageUrl(path, size)} ${size.slice(1)}w`)
    .join(", ");
```

`ImageSize<"poster">` is the type of the sizes of one kind.

## Every image of a title

```ts
import { imageUrl } from "@api-wrappers/tmdb-wrapper";

const { posters } = await tmdb.movies.images(550, {
  include_image_language: ["en", "null"],
});
const urls = posters.map((poster) => imageUrl(poster.file_path, "w500"));
```

`"null"` stands for images without text. Without options you get every language.
