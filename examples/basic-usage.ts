import { isNotFoundError, TMDB } from "@api-wrappers/tmdb-wrapper";

const tmdb = new TMDB({
	accessToken: process.env.TMDB_ACCESS_TOKEN,
	language: "en-US",
});

const popular = await tmdb.movies.popular();
console.log("Popular movies:");
for (const movie of popular.results.slice(0, 5)) {
	console.log(` - ${movie.title} (${movie.release_date.slice(0, 4)})`);
}

const movie = await tmdb.movies.details(550, { append: ["credits"] });
console.log(`\nCast of ${movie.title}:`);
for (const person of movie.credits.cast.slice(0, 5)) {
	console.log(` - ${person.name} as ${person.character}`);
}

try {
	await tmdb.movies.details(0);
} catch (error) {
	if (!isNotFoundError(error)) throw error;
	console.log(`\n${error.message}`);
}
