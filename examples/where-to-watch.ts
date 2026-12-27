import { imageUrl, TMDB } from "@api-wrappers/tmdb-wrapper";

const COUNTRY = process.argv[2] ?? "GB";
const tmdb = new TMDB({ accessToken: process.env.TMDB_ACCESS_TOKEN });

const movie = await tmdb.movies.details(603, { append: ["watch/providers"] });
const streaming = movie["watch/providers"].results[COUNTRY]?.flatrate ?? [];

console.log(`${movie.title} in ${COUNTRY}:`);
if (streaming.length === 0) console.log(" - not on a streaming service");
for (const { provider_name, logo_path } of streaming) {
	console.log(` - ${provider_name} ${imageUrl(logo_path, "w92")}`);
}

const { results: providers } = await tmdb.watchProviders.movie({
	watch_region: COUNTRY,
});
const [service] = providers;
if (service) {
	const { results } = await tmdb.discover.movie({
		with_watch_providers: service.provider_id,
		watch_region: COUNTRY,
		"vote_count.gte": 1000,
		sort_by: "vote_average.desc",
	});
	console.log(`\nBest rated on ${service.provider_name}:`);
	for (const { title, vote_average } of results.slice(0, 5)) {
		console.log(` - ${title} (${vote_average.toFixed(1)})`);
	}
}

console.log("\nStreaming data by JustWatch");
