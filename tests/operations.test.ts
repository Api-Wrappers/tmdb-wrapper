import { describe, expect, test } from "bun:test";
import { operations } from "./operations";
import { setup } from "./support";

const BODIES: Record<string, unknown> = {
	"POST /account/{account_id}/favorite": {
		media_type: "movie",
		media_id: 1,
		favorite: true,
	},
	"POST /account/{account_id}/watchlist": {
		media_type: "tv",
		media_id: 1,
		watchlist: true,
	},
	"POST /authentication/session/new": { request_token: "t" },
	"POST /authentication/session/convert/4": { access_token: "t" },
	"POST /authentication/token/validate_with_login": {
		username: "u",
		password: "p",
		request_token: "t",
	},
	"DELETE /authentication/session": { session_id: "s" },
	"POST /list": { name: "n", description: "d", language: "en" },
	"POST /list/{list_id}/add_item": { media_id: 2 },
	"POST /list/{list_id}/remove_item": { media_id: 2 },
	"POST /movie/{movie_id}/rating": { value: 8 },
	"POST /tv/{series_id}/rating": { value: 8 },
	"POST /tv/{series_id}/season/{season_number}/episode/{episode_number}/rating":
		{ value: 8 },
};

describe("operations", () => {
	for (const [name, call] of Object.entries(operations)) {
		test(name, async () => {
			const { tmdb, requests } = setup();
			await call(tmdb);

			expect(requests).toHaveLength(1);
			const [request] = requests;
			const path = name
				.replace("{time_window}", "day")
				.replace(/\{\w+\}/g, "1")
				.replace(" ", " https://api.themoviedb.org/3");
			expect(`${request?.method} ${request?.url}`).toBe(path);
			expect(request?.body).toEqual(BODIES[name]);
		});
	}
});

describe("query", () => {
	test("sends every kind of option as TMDB expects it", async () => {
		const mock = setup();
		await mock.tmdb.discover.movie({
			"vote_average.gte": 7.5,
			include_adult: false,
			page: 0,
			with_genres: [28, 12],
			with_watch_providers: { or: [8, 9] },
			with_keywords: "1,2",
			with_cast: [],
			with_crew: { or: [] },
			region: undefined,
		});
		expect(mock.query).toEqual({
			"vote_average.gte": 7.5,
			include_adult: false,
			page: 0,
			with_genres: "28,12",
			with_watch_providers: "8|9",
			with_keywords: "1,2",
		});
	});

	test("joins appended keys and image languages", async () => {
		const mock = setup();
		await mock.tmdb.movies.details(1, {
			append: ["credits", "watch/providers"],
			include_image_language: ["en", "null"],
		});
		expect(mock.query).toEqual({
			append_to_response: "credits,watch/providers",
			include_image_language: "en,null",
		});
	});

	test("keeps request settings out of the query", async () => {
		const mock = setup();
		await mock.tmdb.search.movies({
			query: "tom & jerry",
			cache: false,
			deadlineMs: 1000,
			signal: new AbortController().signal,
			tags: ["a"],
			timeoutMs: 1000,
		});
		expect(mock.query).toEqual({ query: "tom & jerry" });
	});

	test("escapes ids", async () => {
		const { tmdb, requests } = setup();
		await tmdb.find.byImdbId("../movie/1?x");
		await tmdb.credits.getById("a/b");
		await tmdb.review.details("a/b");
		await tmdb.guestSessions.ratedTv("a/b");
		await tmdb.tvEpisodeGroups.details("a/b");
		expect(requests.map(({ url }) => new URL(url).pathname)).toEqual([
			"/3/find/..%2Fmovie%2F1%3Fx",
			"/3/credit/a%2Fb",
			"/3/review/a%2Fb",
			"/3/guest_session/a%2Fb/rated/tv",
			"/3/tv/episode_group/a%2Fb",
		]);
	});

	test("find shortcuts name their source", async () => {
		const mock = setup();
		await mock.tmdb.find.byImdbId("tt1", { language: "de" });
		expect(mock.query).toEqual({ external_source: "imdb_id", language: "de" });
		await mock.tmdb.find.byTvdbId(5);
		expect(mock.query).toEqual({ external_source: "tvdb_id" });
	});
});
