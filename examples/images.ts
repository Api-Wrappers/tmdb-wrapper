import { IMAGE_SIZES, imageUrl, TMDB } from "@api-wrappers/tmdb-wrapper";

const tmdb = new TMDB({ accessToken: process.env.TMDB_ACCESS_TOKEN });

const movie = await tmdb.movies.details(550);
for (const size of IMAGE_SIZES.poster) {
	console.log(size, imageUrl(movie.poster_path, size));
}

const { posters } = await tmdb.movies.images(550, {
	include_image_language: ["en", "null"],
});
console.log(`\n${posters.length} posters in English or without text`);
