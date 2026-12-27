/** Compile-time checks, run by `bun run typecheck`. */
import {
	type Credits,
	imageUrl,
	isTv,
	type MediaResult,
	type MovieCredits,
	paginatePages,
	type SeasonDetails,
	type TMDB,
	type TV,
	type TvResult,
	type Videos,
} from "../src";

type Equal<A, B> =
	(<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
		? true
		: false;
const same = <A, B>(_: Equal<A, B>) => {};

export async function resultTypes(tmdb: TMDB, results: MediaResult[]) {
	const plain = await tmdb.movies.details(1);
	// @ts-expect-error credits weren't asked for
	plain.credits;

	const movie = await tmdb.movies.details(1, { append: ["credits", "videos"] });
	same<typeof movie.credits, Omit<MovieCredits, "id">>(true);
	same<typeof movie.videos, Omit<Videos, "id">>(true);
	// @ts-expect-error images weren't asked for
	movie.images;

	// @ts-expect-error not something a movie can append
	tmdb.movies.details(1, { append: ["content_ratings"] });

	const show = await tmdb.tvShows.details(1, {
		append: ["credits", "season/1"],
	});
	same<typeof show.credits, Omit<Credits, "id">>(true);
	same<(typeof show)["season/1"], Omit<SeasonDetails, "id"> | undefined>(true);

	const { results: similar } = await tmdb.tvShows.recommendations(1);
	same<(typeof similar)[number], TV & { media_type: "tv" }>(true);

	same<ReturnType<typeof onlyShows>, TvResult[]>(true);
	function onlyShows() {
		return results.filter(isTv);
	}

	for await (const item of paginatePages((page) =>
		tmdb.tvShows.popular({ page }),
	)) {
		same<typeof item, TV>(true);
	}

	same<ReturnType<typeof poster>, string | null>(true);
	function poster() {
		return imageUrl(plain.poster_path, "w342");
	}
	// @ts-expect-error not a size TMDB serves
	imageUrl("/a.jpg", "w501");

	tmdb.discover.movie({ with_genres: { or: [28, 12] } });
	// @ts-expect-error misspelled
	tmdb.discover.movie({ sort_by: "popularity.up" });
	// @ts-expect-error a query is required
	tmdb.search.movies({});
}
