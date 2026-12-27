import { describe, expect, test } from "bun:test";
import { inspect } from "node:util";
import {
	type AuthError,
	createLoggerPlugin,
	getTMDBStatusCode,
	isApiError,
	isAuthError,
	isNotFoundError,
	isRateLimitError,
	isTimeoutError,
	TMDB,
	type TMDBClientConfig,
} from "../src";
import { failure, setup } from "./support";

const API_KEY = "0123456789abcdef0123456789abcdef";
const unavailable = () => failure(503, 9, "Service offline.");
const rejection = (promise: Promise<unknown>) =>
	promise.then(
		() => {
			throw new Error("Expected a rejection.");
		},
		(error: unknown) => error as Error,
	);

describe("credentials", () => {
	const connect = (config: TMDBClientConfig) =>
		setup([{}], { accessToken: undefined, ...config });

	test("sends the token as a header", async () => {
		const mock = setup();
		await mock.tmdb.movies.latest();
		expect(mock.requests[0]?.headers.authorization).toBe("Bearer token");
		expect(mock.query).toEqual({});
	});

	test("sends the key in the query", async () => {
		const mock = connect({ apiKey: API_KEY });
		await mock.tmdb.movies.latest();
		expect(mock.requests[0]?.headers).not.toHaveProperty("authorization");
		expect(mock.query).toEqual({ api_key: API_KEY });
	});

	test("only sends the token when both are set", async () => {
		const mock = connect({ accessToken: "token", apiKey: API_KEY });
		await mock.tmdb.movies.latest();
		expect(mock.requests[0]?.headers.authorization).toBe("Bearer token");
		expect(mock.query).toEqual({});
	});

	const constructionError = (config: string | TMDBClientConfig) => {
		try {
			new TMDB(config);
		} catch (error) {
			return error as AuthError;
		}
		throw new Error("Expected the constructor to throw.");
	};

	test.each([
		[""],
		[{}],
		[{ accessToken: undefined, apiKey: "" }],
	])("rejects missing credentials: %p", (config) => {
		const error = constructionError(config);
		expect(isAuthError(error)).toBe(true);
		expect(error.message).toContain("themoviedb.org/settings/api");
	});

	test("explains swapped credentials", () => {
		expect(constructionError(API_KEY).message).toContain("{ apiKey }");
		expect(constructionError({ apiKey: "eyJhbGci.x.y" }).message).toContain(
			"{ accessToken }",
		);
	});

	test("needs no credentials for a proxy", async () => {
		const { tmdb, requests } = connect({ baseUrl: "https://my.app/tmdb" });
		await tmdb.movies.details(550);
		expect(requests[0]?.url).toBe("https://my.app/tmdb/movie/550");
		expect(requests[0]?.headers).not.toHaveProperty("authorization");
	});

	test("keeps secrets out of errors, logs, and inspection", async () => {
		const lines: unknown[][] = [];
		const log = (...line: unknown[]) => void lines.push(line);
		const { tmdb } = setup([unavailable(), failure(404, 34, "Not found.")], {
			accessToken: undefined,
			apiKey: API_KEY,
			sessionId: "secret-session",
			plugins: [
				createLoggerPlugin({
					logger: { info: log, warn: log, error: log },
				}),
			],
		});
		const error = await rejection(tmdb.account.details(1));

		expect(lines.length).toBeGreaterThan(0);
		for (const value of [lines, error, tmdb]) {
			const text = inspect(value, { depth: 12, showHidden: true });
			expect(text).not.toContain(API_KEY);
			expect(text).not.toContain("secret-session");
		}
		expect(JSON.stringify(error)).not.toContain(API_KEY);
	});
});

describe("errors", () => {
	test("include TMDB's explanation and code", async () => {
		const { tmdb } = setup([failure(404, 34, "No such resource.")]);
		const error = await rejection(tmdb.movies.details(0));
		expect(isNotFoundError(error)).toBe(true);
		expect(error.message).toEndWith(": No such resource.");
		expect(getTMDBStatusCode(error)).toBe(34);
	});

	test("cope with bodies that aren't TMDB's", async () => {
		const { tmdb } = setup([new Response("<html>", { status: 400 })]);
		const error = await rejection(tmdb.movies.details(0));
		expect(isApiError(error)).toBe(true);
		expect(getTMDBStatusCode(error)).toBeUndefined();
		expect(getTMDBStatusCode(new Error("x"))).toBeUndefined();
	});

	test("say how long a rate limit lasts", async () => {
		const { tmdb } = setup(
			[failure(429, 25, "Slow down.", { "retry-after": "7" })],
			{ retry: { maxAttempts: 1 } },
		);
		const error = await rejection(tmdb.movies.latest());
		expect(isRateLimitError(error) && error.retryAfterMs).toBe(7000);
	});

	test("cancelling rejects with the reason", async () => {
		const { tmdb } = setup([() => new Promise(() => {})]);
		const controller = new AbortController();
		const reason = new Error("changed my mind");
		const result = rejection(
			tmdb.movies.details(1, { signal: controller.signal }),
		);
		controller.abort(reason);
		expect(await result).toBe(reason);
	});

	test("a slow request times out", async () => {
		const { tmdb } = setup([() => new Promise(() => {})], {
			retry: { maxAttempts: 1 },
		});
		const error = await rejection(tmdb.movies.details(1, { timeoutMs: 5 }));
		expect(isTimeoutError(error)).toBe(true);
	});
});

describe("retries", () => {
	test("reads are retried", async () => {
		const { tmdb, requests } = setup([unavailable(), { id: 1 }]);
		expect(await tmdb.movies.details(1)).toMatchObject({ id: 1 });
		expect(requests).toHaveLength(2);
	});

	const writes: Record<string, (tmdb: TMDB) => Promise<unknown>> = {
		"creating a list": (t) =>
			t.lists.create({ name: "n", description: "", language: "en" }),
		"adding to a list": (t) => t.lists.addMovie(1, 2),
		"removing from a list": (t) => t.lists.removeMovie(1, 2),
		"clearing a list": (t) => t.lists.clear(1, { confirm: true }),
		"rating a movie": (t) => t.movies.addRating(1, 8),
		"rating an episode": (t) =>
			t.tvEpisodes.addRating(
				{ tvShowID: 1, seasonNumber: 1, episodeNumber: 1 },
				8,
			),
	};
	test.each(Object.entries(writes))("%s is sent once", async (_, write) => {
		const { tmdb, requests } = setup([unavailable()], { sessionId: "s" });
		await rejection(write(tmdb));
		expect(requests).toHaveLength(1);
	});

	test("deleting is safe to repeat, so it is retried", async () => {
		const { tmdb, requests } = setup([unavailable(), {}], { sessionId: "s" });
		await tmdb.lists.delete(1);
		expect(requests).toHaveLength(2);
	});
});

describe("client defaults", () => {
	const defaults = { language: "de-DE", region: "DE" };

	test("fill in what a call leaves out", async () => {
		const mock = setup([{}], defaults);
		await mock.tmdb.movies.popular({ page: 2 });
		expect(mock.query).toEqual({ ...defaults, page: 2 });
		await mock.tmdb.movies.popular({ language: "fr", region: undefined });
		expect(mock.query).toEqual({ language: "fr", region: "DE" });
	});

	test("are only sent where TMDB takes them", async () => {
		const mock = setup([{}], defaults);
		await mock.tmdb.tvShows.popular();
		expect(mock.query).toEqual({ language: "de-DE" });
		await mock.tmdb.movies.keywords(1);
		expect(mock.query).toEqual({});
	});

	test("don't hide images", async () => {
		const mock = setup([{}], defaults);
		await mock.tmdb.movies.images(1);
		expect(mock.query).toEqual({});
	});
});

describe("sessions", () => {
	test("a user session covers account, list, and rating methods", async () => {
		const mock = setup([{}], { sessionId: "s", guestSessionId: "g" });
		await mock.tmdb.account.details(1);
		expect(mock.query).toEqual({ session_id: "s" });
		await mock.tmdb.lists.delete(1);
		expect(mock.query).toEqual({ session_id: "s" });
		await mock.tmdb.movies.addRating(1, 5);
		expect(mock.query).toEqual({ session_id: "s" });
		await mock.tmdb.movies.details(1);
		expect(mock.query).toEqual({});
	});

	test("a guest session is only used for ratings", async () => {
		const mock = setup([{}], { guestSessionId: "g" });
		await mock.tmdb.movies.addRating(1, 5);
		expect(mock.query).toEqual({ guest_session_id: "g" });
		await mock.tmdb.account.details(1);
		expect(mock.query).toEqual({});
	});

	test("a session in the call replaces the client's", async () => {
		const mock = setup([{}], { sessionId: "s" });
		await mock.tmdb.movies.addRating(1, 5, { guest_session_id: "g2" });
		expect(mock.query).toEqual({ guest_session_id: "g2" });
		await mock.tmdb.account.details(1, { session_id: "s2" });
		expect(mock.query).toEqual({ session_id: "s2" });
	});

	test("withSession() shares the connection and settings", async () => {
		const mock = setup([{}], { language: "de", sessionId: "s" });
		const user = mock.tmdb.withSession({ sessionId: "u" });
		await user.account.favoriteTv(1);
		expect(mock.query).toEqual({ language: "de", session_id: "u" });
		await user.withSession({ guestSessionId: "g" }).tvShows.deleteRating(1);
		expect(mock.query).toEqual({ guest_session_id: "g" });
		await mock.tmdb.account.details(1);
		expect(mock.query).toEqual({ session_id: "s" });
	});
});

describe("connection", () => {
	test("request() reaches any path", async () => {
		const { tmdb, requests } = setup([{ ok: true }], { language: "de" });
		expect(
			await tmdb.request<{ ok: boolean }>("/new/thing", { query: { a: 1 } }),
		).toEqual({ ok: true });
		expect(requests[0]?.url).toBe("https://api.themoviedb.org/3/new/thing");
		expect(requests[0]?.query).toEqual({ a: 1 });
	});

	test("request() keeps the caller's own error mapping", async () => {
		const { tmdb } = setup([failure(400, 5, "Bad.")]);
		const mine = new Error("mine");
		const error = await rejection(
			tmdb.request("/x", { detectError: () => mine }),
		);
		expect(error).toBe(mine);
	});

	test("limits how many requests are open", async () => {
		let open = 0;
		let most = 0;
		const { tmdb } = setup(
			[
				async () => {
					most = Math.max(most, ++open);
					await Bun.sleep(1);
					open--;
					return Response.json({});
				},
			],
			{ rateLimit: { maxConcurrent: 2 } },
		);
		await Promise.all([1, 2, 3, 4, 5].map((id) => tmdb.movies.details(id)));
		expect(most).toBe(2);
	});

	test("clients share TMDB's limits by default", async () => {
		let open = 0;
		let most = 0;
		const slow = async () => {
			most = Math.max(most, ++open);
			await Bun.sleep(5);
			open--;
			return Response.json({});
		};
		const clients = [1, 2].map(
			() => setup([slow], { rateLimit: undefined }).tmdb,
		);
		await Promise.all(
			clients.flatMap((tmdb) =>
				Array.from({ length: 15 }, (_, id) => tmdb.movies.details(id)),
			),
		);
		expect(most).toBe(20);
	});

	test("disposing one client leaves the others working", async () => {
		const [first, second] = [1, 2].map(
			() => setup([{}], { rateLimit: undefined }).tmdb,
		);
		await first?.movies.latest();
		await first?.dispose();
		expect(await second?.movies.latest()).toEqual({} as never);
	});
});
