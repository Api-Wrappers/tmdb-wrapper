import type { ReleaseType } from "./movies";
import type { ListOptions } from "./options";

/**
 * One value, a list that must all match, or `{ or: [...] }` where any match is
 * enough. A string in TMDB's own format, such as `"28,12"`, also works.
 */
export type Filter<T extends string | number> =
	| T
	| readonly T[]
	| { or: readonly T[] };

type SortBy<TField extends string> = `${TField}.asc` | `${TField}.desc`;

export type MovieSortBy = SortBy<
	| "original_title"
	| "popularity"
	| "primary_release_date"
	| "revenue"
	| "title"
	| "vote_average"
	| "vote_count"
>;

export type TvSortBy = SortBy<
	| "first_air_date"
	| "name"
	| "original_name"
	| "popularity"
	| "vote_average"
	| "vote_count"
>;

export type WatchMonetizationType =
	| "ads"
	| "buy"
	| "flatrate"
	| "free"
	| "rent";

type IdFilter = Filter<number | string>;

interface DiscoverOptions extends ListOptions {
	include_adult?: boolean;
	"vote_average.gte"?: number;
	"vote_average.lte"?: number;
	"vote_count.gte"?: number;
	"vote_count.lte"?: number;
	/** Needed for the `watch` filters to have an effect. */
	watch_region?: string;
	with_companies?: IdFilter;
	with_genres?: IdFilter;
	with_keywords?: IdFilter;
	with_origin_country?: Filter<string>;
	with_original_language?: Filter<string>;
	"with_runtime.gte"?: number;
	"with_runtime.lte"?: number;
	with_watch_monetization_types?: Filter<WatchMonetizationType>;
	with_watch_providers?: IdFilter;
	without_companies?: IdFilter;
	without_genres?: IdFilter;
	without_keywords?: IdFilter;
	without_watch_providers?: IdFilter;
}

export interface DiscoverMovieOptions extends DiscoverOptions {
	/** Needs `certification_country`. */
	certification?: string;
	"certification.gte"?: string;
	"certification.lte"?: string;
	certification_country?: string;
	include_video?: boolean;
	"primary_release_date.gte"?: string;
	"primary_release_date.lte"?: string;
	primary_release_year?: number;
	region?: string;
	"release_date.gte"?: string;
	"release_date.lte"?: string;
	sort_by?: MovieSortBy;
	with_cast?: IdFilter;
	with_crew?: IdFilter;
	with_people?: IdFilter;
	/** See `RELEASE_TYPES`. */
	with_release_type?: Filter<ReleaseType>;
	year?: number;
}

export interface DiscoverTvOptions extends DiscoverOptions {
	"air_date.gte"?: string;
	"air_date.lte"?: string;
	"first_air_date.gte"?: string;
	"first_air_date.lte"?: string;
	first_air_date_year?: number;
	include_null_first_air_dates?: boolean;
	screened_theatrically?: boolean;
	sort_by?: TvSortBy;
	timezone?: string;
	with_networks?: IdFilter;
	/** 0 returning, 1 planned, 2 in production, 3 ended, 4 cancelled, 5 pilot. */
	with_status?: Filter<number>;
	/** 0 documentary, 1 news, 2 miniseries, 3 reality, 4 scripted, 5 talk show, 6 video. */
	with_type?: Filter<number>;
}
