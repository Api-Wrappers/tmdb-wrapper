import { isMovie, isTv, paginatePages, TMDB } from "@api-wrappers/tmdb-wrapper";

const tmdb = new TMDB({
	accessToken: process.env.TMDB_ACCESS_TOKEN,
	language: "en-US",
});

const { results } = await tmdb.search.multi({ query: "Blade Runner" });
console.log(
	"Movies:",
	results.filter(isMovie).map((movie) => movie.title),
);
console.log(
	"Shows:",
	results.filter(isTv).map((show) => show.name),
);

const scienceFiction = paginatePages(
	(page) =>
		tmdb.discover.movie({
			with_genres: 878,
			"vote_count.gte": 1000,
			sort_by: "vote_average.desc",
			page,
		}),
	{ maxItems: 30 },
);
console.log("\nBest rated science fiction:");
for await (const movie of scienceFiction) {
	console.log(` - ${movie.title} (${movie.vote_average.toFixed(1)})`);
}
