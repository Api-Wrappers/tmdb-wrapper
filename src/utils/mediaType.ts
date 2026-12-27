import type { MovieResult, PersonResult, TvResult } from "../types";

/** Any result with a `media_type`, such as those of `search.multi()`. */
type Tagged = { media_type: string };

export const isMovie = <T extends Tagged>(
	result: T,
): result is Extract<T, { media_type: MovieResult["media_type"] }> =>
	result.media_type === "movie";

export const isTv = <T extends Tagged>(
	result: T,
): result is Extract<T, { media_type: TvResult["media_type"] }> =>
	result.media_type === "tv";

export const isPerson = <T extends Tagged>(
	result: T,
): result is Extract<T, { media_type: PersonResult["media_type"] }> =>
	result.media_type === "person";
