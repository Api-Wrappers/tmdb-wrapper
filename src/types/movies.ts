import type {
	AccountStates,
	AlternativeTitle,
	Changes,
	Company,
	Genre,
	Images,
	Keyword,
	Page,
	PageOf,
	ProductionCountry,
	ResultsOf,
	Review,
	SpokenLanguage,
	Translations,
	Videos,
	WatchProviders,
} from "./common";
import type { MovieCredits } from "./credits";
import type { MediaList } from "./lists";

/** A movie as it appears in lists and search results. */
export interface Movie {
	adult: boolean;
	backdrop_path: string | null;
	genre_ids: number[];
	id: number;
	original_language: string;
	original_title: string;
	/** Empty when TMDB has none in the requested language. */
	overview: string;
	popularity: number;
	poster_path: string | null;
	/** `YYYY-MM-DD`, or empty when unknown. */
	release_date: string;
	softcore: boolean;
	title: string;
	video: boolean;
	vote_average: number;
	vote_count: number;
}

export interface CollectionSummary {
	id: number;
	name: string;
	backdrop_path: string | null;
	poster_path: string | null;
}

export interface MovieDetails extends Omit<Movie, "genre_ids"> {
	belongs_to_collection: CollectionSummary | null;
	/** US dollars, or 0 when unknown. */
	budget: number;
	genres: Genre[];
	/** Empty when there is none. */
	homepage: string;
	imdb_id: string | null;
	origin_country: string[];
	production_companies: Company[];
	production_countries: ProductionCountry[];
	/** US dollars, or 0 when unknown. */
	revenue: number;
	/** Minutes, or 0 when unknown. */
	runtime: number;
	spoken_languages: SpokenLanguage[];
	status: string;
	tagline: string;
}

export const RELEASE_TYPES = {
	premiere: 1,
	theatricalLimited: 2,
	theatrical: 3,
	digital: 4,
	physical: 5,
	tv: 6,
} as const;

export type ReleaseType = (typeof RELEASE_TYPES)[keyof typeof RELEASE_TYPES];

export interface ReleaseDate {
	/** Empty when unrated or unknown. */
	certification: string;
	descriptors: string[];
	iso_639_1: string;
	note: string;
	release_date: string;
	type: ReleaseType;
}

export interface CountryReleaseDates {
	iso_3166_1: string;
	release_dates: ReleaseDate[];
}

export interface MovieAlternativeTitles {
	id: number;
	titles: AlternativeTitle[];
}

export interface MovieKeywords {
	id: number;
	keywords: Keyword[];
}

export interface MovieExternalIds {
	id: number;
	facebook_id: string | null;
	imdb_id: string | null;
	instagram_id: string | null;
	twitter_id: string | null;
	wikidata_id: string | null;
}

export interface MovieTranslationData {
	homepage: string;
	overview: string;
	runtime: number;
	tagline: string;
	title: string;
}

/** Movies released within `dates`. */
export interface DatedMoviePage extends Page<Movie> {
	dates: { maximum: string; minimum: string };
}

export type MovieRecommendation = Movie & { media_type: "movie" };

/** What `append` can add to `movies.details()`. */
export interface MovieAppends {
	account_states: Omit<AccountStates, "id">;
	alternative_titles: Omit<MovieAlternativeTitles, "id">;
	changes: Changes;
	credits: Omit<MovieCredits, "id">;
	external_ids: Omit<MovieExternalIds, "id">;
	images: Omit<Images, "id">;
	keywords: Omit<MovieKeywords, "id">;
	lists: Omit<PageOf<MediaList>, "id">;
	recommendations: Page<MovieRecommendation>;
	release_dates: Omit<ResultsOf<CountryReleaseDates>, "id">;
	reviews: Omit<PageOf<Review>, "id">;
	similar: Page<Movie>;
	translations: Omit<Translations<MovieTranslationData>, "id">;
	videos: Omit<Videos, "id">;
	"watch/providers": Omit<WatchProviders, "id">;
}
