import { type Paginator, paginate } from "@api-wrappers/api-core";
import type { Page } from "../types";

/** TMDB rejects higher page numbers, even when `total_pages` is higher. */
const MAX_PAGE = 500;

export interface PaginatePagesOptions {
	/** First page to load. Defaults to 1. */
	page?: number;
	/** Stop after this many items. */
	maxItems?: number;
}

/**
 * Loops over every item of a paged method, loading pages as they are needed.
 *
 * @example
 * ```ts
 * const movies = paginatePages((page) => tmdb.movies.popular({ page }));
 * for await (const movie of movies) console.log(movie.title);
 * ```
 */
export function paginatePages<TPage extends Page<unknown>>(
	fetchPage: (page: number) => Promise<TPage>,
	{ page: start = 1, maxItems }: PaginatePagesOptions = {},
): Paginator<TPage, TPage["results"][number]> {
	return paginate({
		start,
		maxItems,
		fetchPage,
		getItems: (page) => page.results,
		getNext: (page, number) =>
			number < Math.min(page.total_pages, MAX_PAGE) ? number + 1 : undefined,
	});
}
