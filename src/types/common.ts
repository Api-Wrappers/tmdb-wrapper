/** One page of a list. TMDB serves at most 500 pages, even when `total_pages` is higher. */
export interface Page<T> {
	page: number;
	results: T[];
	total_pages: number;
	total_results: number;
}

/** A page of results that belong to the item with this `id`. */
export interface PageOf<T> extends Page<T> {
	id: number;
}

/** A complete list that belongs to the item with this `id`. */
export interface ResultsOf<T> {
	id: number;
	results: T[];
}

export type MediaType = "movie" | "tv" | "person";

export interface StatusResponse {
	success?: boolean;
	status_code: number;
	status_message: string;
}

export interface Genre {
	id: number;
	name: string;
}

export interface Genres {
	genres: Genre[];
}

export interface Keyword {
	id: number;
	name: string;
}

export interface Company {
	id: number;
	logo_path: string | null;
	name: string;
	/** Empty when unknown. */
	origin_country: string;
}

export type Network = Company;

export interface ProductionCountry {
	iso_3166_1: string;
	name: string;
}

export interface SpokenLanguage {
	english_name: string;
	iso_639_1: string;
	name: string;
}

export interface Image {
	aspect_ratio: number;
	file_path: string;
	height: number;
	/** `null` when the image has no text. */
	iso_639_1: string | null;
	iso_3166_1: string | null;
	vote_average: number;
	vote_count: number;
	width: number;
}

export interface Images {
	id: number;
	backdrops: Image[];
	logos: Image[];
	posters: Image[];
}

/** Company and network logos. `file_type` says whether an SVG exists. */
export interface LogoImage {
	aspect_ratio: number;
	file_path: string;
	file_type: string;
	height: number;
	id: string;
	vote_average: number;
	vote_count: number;
	width: number;
}

export interface Logos {
	id: number;
	logos: LogoImage[];
}

export interface Video {
	id: string;
	iso_639_1: string;
	iso_3166_1: string;
	/** Video id on `site`, such as the YouTube id. */
	key: string;
	name: string;
	official: boolean;
	published_at: string;
	site: string;
	size: number;
	type: string;
}

export type Videos = ResultsOf<Video>;

export interface AlternativeTitle {
	iso_3166_1: string;
	title: string;
	/** Often empty. */
	type: string;
}

export interface AlternativeName {
	name: string;
	type: string;
}

export interface Translation<TData> {
	iso_3166_1: string;
	iso_639_1: string;
	name: string;
	english_name: string;
	/** Fields without a translation are empty. */
	data: TData;
}

export interface Translations<TData> {
	id: number;
	translations: Translation<TData>[];
}

export interface AuthorDetails {
	name: string;
	username: string;
	avatar_path: string | null;
	rating: number | null;
}

export interface Review {
	author: string;
	author_details: AuthorDetails;
	content: string;
	created_at: string;
	id: string;
	updated_at: string;
	url: string;
}

export interface ReviewDetails extends Review {
	iso_639_1: string;
	media_id: number;
	media_title: string;
	media_type: "movie" | "tv";
}

export interface ChangeItem {
	id: string;
	action: string;
	time: string;
	iso_639_1: string;
	iso_3166_1: string;
	/** The shape depends on the `key` of the change. */
	value?: unknown;
	original_value?: unknown;
}

export interface Change {
	key: string;
	items: ChangeItem[];
}

export interface Changes {
	changes: Change[];
}

/** An id that changed recently. The flags are `null` once the item is deleted. */
export interface ChangedMedia {
	id: number;
	adult: boolean | null;
	softcore?: boolean | null;
}

export type RatingState = false | { value: number };

export interface AccountStates {
	id: number;
	favorite: boolean;
	rated: RatingState;
	watchlist: boolean;
}

export interface WatchProvider {
	display_priority: number;
	logo_path: string | null;
	provider_id: number;
	provider_name: string;
}

/** Where to watch in one country. Data by JustWatch, which must be credited. */
export interface WatchProviderRegion {
	link: string;
	flatrate?: WatchProvider[];
	free?: WatchProvider[];
	ads?: WatchProvider[];
	rent?: WatchProvider[];
	buy?: WatchProvider[];
}

export interface WatchProviders {
	id: number;
	/** Keyed by ISO 3166-1 country code. */
	results: Record<string, WatchProviderRegion | undefined>;
}

export interface WatchProviderListItem extends WatchProvider {
	/** Sort position per country code. */
	display_priorities: Record<string, number | undefined>;
}

export interface Region {
	iso_3166_1: string;
	english_name: string;
	native_name: string;
}
