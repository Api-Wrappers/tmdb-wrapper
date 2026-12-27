import { describe, expect, test } from "bun:test";
import {
	imageUrl,
	isMovie,
	isPerson,
	isTv,
	type MediaResult,
	paginatePages,
} from "../src";
import { setup } from "./support";

describe("imageUrl", () => {
	test("builds a URL", () => {
		expect(imageUrl("/a.jpg", "w342")).toBe(
			"https://image.tmdb.org/t/p/w342/a.jpg",
		);
		expect(imageUrl("/a.jpg")).toBe(
			"https://image.tmdb.org/t/p/original/a.jpg",
		);
	});

	test("is null without a path", () => {
		expect(imageUrl(null)).toBeNull();
		expect(imageUrl(undefined, "w92")).toBeNull();
	});
});

test("guards tell mixed results apart", () => {
	const results = [
		{ media_type: "movie" },
		{ media_type: "tv" },
		{ media_type: "person" },
	] as MediaResult[];
	expect(results.map(isMovie)).toEqual([true, false, false]);
	expect(results.map(isTv)).toEqual([false, true, false]);
	expect(results.map(isPerson)).toEqual([false, false, true]);
});

describe("paginatePages", () => {
	const paged = (total_pages: number) =>
		setup([
			({ query }) =>
				Response.json({
					page: query?.page,
					results: [{ id: Number(query?.page) }],
					total_pages,
				}),
		]);

	test("loops over every item", async () => {
		const { tmdb } = paged(3);
		const ids: number[] = [];
		for await (const movie of paginatePages((page) =>
			tmdb.movies.popular({ page }),
		)) {
			ids.push(movie.id);
		}
		expect(ids).toEqual([1, 2, 3]);
	});

	test("starts and stops where it is told", async () => {
		const { tmdb, requests } = paged(100);
		const ids: number[] = [];
		for await (const show of paginatePages(
			(page) => tmdb.tvShows.popular({ page }),
			{ page: 4, maxItems: 2 },
		)) {
			ids.push(show.id);
		}
		expect(ids).toEqual([4, 5]);
		expect(requests).toHaveLength(2);
	});

	test("stops at the last page TMDB serves", async () => {
		const { tmdb } = paged(1001);
		const pages: number[] = [];
		for await (const page of paginatePages(
			(number) => tmdb.movies.popular({ page: number }),
			{ page: 499 },
		).pages()) {
			pages.push(page.page);
		}
		expect(pages).toEqual([499, 500]);
	});
});

describe("tvSeasons.many", () => {
	const seasons = (existing: number[]) =>
		setup([
			({ query }) => {
				const keys = String(query?.append_to_response).split(",");
				const numbers = keys.map((key) => Number(key.split("/")[1]));
				return Response.json({
					seasons: existing.map((season_number) => ({
						id: 100 + season_number,
						season_number,
					})),
					...Object.fromEntries(
						numbers
							.filter((number) => existing.includes(number))
							.map((number) => [`season/${number}`, { season_number: number }]),
					),
				});
			},
		]);

	test("loads 20 seasons per request, in order, with their ids", async () => {
		const existing = Array.from({ length: 25 }, (_, index) => index);
		const { tmdb, requests } = seasons(existing);
		const wanted = [...existing].reverse();
		const result = await tmdb.tvSeasons.many(1, wanted, { language: "de" });
		expect(requests).toHaveLength(2);
		expect(requests[0]?.query?.language).toBe("de");
		expect(result.map((season) => season.season_number)).toEqual(wanted);
		expect(result[0]?.id).toBe(124);
	});

	test("leaves out seasons that don't exist", async () => {
		const { tmdb } = seasons([1]);
		const result = await tmdb.tvSeasons.many(1, [1, 99]);
		expect(result.map((season) => season.season_number)).toEqual([1]);
	});

	test("sends nothing for an empty list", async () => {
		const { tmdb, requests } = seasons([1]);
		expect(await tmdb.tvSeasons.many(1, [])).toEqual([]);
		expect(requests).toHaveLength(0);
	});
});

test("getApprovalUrl links to the page that approves a token", () => {
	const { authentication } = setup().tmdb;
	expect(authentication.getApprovalUrl("abc")).toBe(
		"https://www.themoviedb.org/authenticate/abc",
	);
	expect(authentication.getApprovalUrl("abc", "https://my.app/?a=1")).toBe(
		"https://www.themoviedb.org/authenticate/abc?redirect_to=https%3A%2F%2Fmy.app%2F%3Fa%3D1",
	);
});
