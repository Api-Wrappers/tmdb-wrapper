import type { RequestOptions } from "@api-wrappers/api-core";

/** Settings accepted by every method that sends a request. */
export type TMDBRequestOptions = Pick<
	RequestOptions,
	"cache" | "deadlineMs" | "signal" | "tags" | "timeoutMs"
>;

export interface LanguageOptions extends TMDBRequestOptions {
	/** ISO 639-1, with an optional country: `en` or `en-US`. */
	language?: string;
}

export interface PageOptions extends TMDBRequestOptions {
	/** 1 to 500. */
	page?: number;
}

export interface ListOptions extends LanguageOptions, PageOptions {}

export interface RegionListOptions extends ListOptions {
	/** ISO 3166-1 country code. */
	region?: string;
}

export interface TimezoneListOptions extends ListOptions {
	timezone?: string;
}

export interface ChangeOptions extends PageOptions {
	/** `YYYY-MM-DD`. At most 14 days before `end_date`. */
	start_date?: string;
	end_date?: string;
}

export interface SessionOptions extends TMDBRequestOptions {
	session_id?: string;
}

/** Sign in as a user with `session_id`, or as a guest with `guest_session_id`. */
export interface AnySessionOptions extends SessionOptions {
	guest_session_id?: string;
}

export interface ImageOptions extends TMDBRequestOptions {
	/** Only returns images in this language. Omit it to get every image. */
	language?: string;
	/** More languages to include. Use `"null"` for images without text. */
	include_image_language?: readonly string[];
}

export interface VideoOptions extends LanguageOptions {
	/** More languages to include. */
	include_video_language?: readonly string[];
}

export interface DetailsOptions<TKey> extends LanguageOptions {
	/** Extra data to load in the same request, at most 20 entries. */
	append?: readonly TKey[];
	include_image_language?: readonly string[];
	include_video_language?: readonly string[];
}

/** `TDetails` plus the entries of `TAppends` that were asked for. */
export type WithAppends<
	TDetails,
	TAppends,
	TKey extends keyof TAppends,
> = TDetails & {
	[K in TKey as undefined extends TAppends[K] ? never : K]: TAppends[K];
} & {
	[K in TKey as undefined extends TAppends[K] ? K : never]?: TAppends[K];
};

export type SortByAdded = "created_at.asc" | "created_at.desc";

export interface GuestRatedOptions extends ListOptions {
	sort_by?: SortByAdded;
}

export interface AccountMediaOptions extends GuestRatedOptions {
	session_id?: string;
}

export interface AccountListsOptions extends PageOptions {
	session_id?: string;
}

export interface SearchOptions extends PageOptions {
	query: string;
}

export interface MediaSearchOptions extends SearchOptions {
	include_adult?: boolean;
	language?: string;
}

export interface CollectionSearchOptions extends MediaSearchOptions {
	region?: string;
}

export interface MovieSearchOptions extends MediaSearchOptions {
	primary_release_year?: number;
	region?: string;
	year?: number;
}

export interface TvSearchOptions extends MediaSearchOptions {
	first_air_date_year?: number;
	/** Matches the first air date and every episode's air date. */
	year?: number;
}

export interface WatchProviderOptions extends LanguageOptions {
	/** ISO 3166-1 country code. */
	watch_region?: string;
}
