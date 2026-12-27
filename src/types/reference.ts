import type { Image } from "./common";
import type { CollectionSummary, Movie } from "./movies";
import type { Person } from "./people";
import type { EpisodeSummary, Season, TV } from "./tv";

export interface Configuration {
	change_keys: string[];
	images: {
		base_url: string;
		secure_base_url: string;
		backdrop_sizes: string[];
		logo_sizes: string[];
		poster_sizes: string[];
		profile_sizes: string[];
		still_sizes: string[];
	};
}

export interface Language {
	iso_639_1: string;
	english_name: string;
	name: string;
}

export interface Timezone {
	iso_3166_1: string;
	zones: string[];
}

export interface DepartmentJobs {
	department: string;
	jobs: string[];
}

export interface Certification {
	certification: string;
	meaning: string;
	order: number;
}

export interface Certifications {
	/** Keyed by ISO 3166-1 country code. */
	certifications: Record<string, Certification[] | undefined>;
}

export interface Collection extends CollectionSummary {
	adult: boolean;
	original_language: string;
	original_name: string;
	overview: string;
}

export interface CollectionDetails extends Omit<Collection, "adult"> {
	parts: (Movie & { media_type: "movie" })[];
}

export interface CollectionImages {
	id: number;
	backdrops: Image[];
	posters: Image[];
}

export interface CollectionTranslationData {
	homepage: string;
	overview: string;
	title: string;
}

export interface NetworkDetails {
	headquarters: string;
	homepage: string;
	id: number;
	logo_path: string | null;
	name: string;
	origin_country: string;
}

export interface CompanyDetails extends NetworkDetails {
	description: string;
	parent_company: {
		id: number;
		logo_path: string | null;
		name: string;
	} | null;
}

export type MovieResult = Movie & { media_type: "movie" };
export type TvResult = TV & { media_type: "tv" };
export type PersonResult = Person & { media_type: "person" };
/** Tell them apart with `isMovie()`, `isTv()`, and `isPerson()`. */
export type MediaResult = MovieResult | TvResult | PersonResult;

export type ExternalSource =
	| "facebook_id"
	| "imdb_id"
	| "instagram_id"
	| "tiktok_id"
	| "tvdb_id"
	| "twitter_id"
	| "wikidata_id"
	| "youtube_id";

export interface FindResults {
	movie_results: MovieResult[];
	person_results: PersonResult[];
	tv_results: TvResult[];
	tv_episode_results: (EpisodeSummary & { media_type: "tv_episode" })[];
	tv_season_results: (Season & {
		media_type: "tv_season";
		show_id: number;
	})[];
}

export type TimeWindow = "day" | "week";

export interface TrendingResults {
	all: MediaResult;
	movie: MovieResult;
	person: PersonResult;
	tv: TvResult;
}
