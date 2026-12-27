import type {
	AccountStates,
	AlternativeTitle,
	Changes,
	Company,
	Genre,
	Image,
	Images,
	Keyword,
	Network,
	Page,
	PageOf,
	ProductionCountry,
	RatingState,
	ResultsOf,
	Review,
	SpokenLanguage,
	Translations,
	Videos,
	WatchProviders,
} from "./common";
import type {
	AggregateCredits,
	Credits,
	Crew,
	EpisodeCredits,
	GuestStar,
} from "./credits";
import type { MediaList } from "./lists";

/** A TV show as it appears in lists and search results. */
export interface TV {
	adult: boolean;
	backdrop_path: string | null;
	/** `YYYY-MM-DD`, or empty when unknown. */
	first_air_date: string;
	genre_ids: number[];
	id: number;
	name: string;
	origin_country: string[];
	original_language: string;
	original_name: string;
	/** Empty when TMDB has none in the requested language. */
	overview: string;
	popularity: number;
	poster_path: string | null;
	softcore: boolean;
	vote_average: number;
	vote_count: number;
}

export interface CreatedBy {
	credit_id: string;
	gender: number;
	id: number;
	name: string;
	original_name: string;
	profile_path: string | null;
}

/** An episode without its crew and guest stars. */
export interface EpisodeSummary {
	air_date: string | null;
	episode_number: number;
	/** Such as `standard`, `finale`, or `mid_season`. */
	episode_type: string;
	id: number;
	name: string;
	overview: string;
	production_code: string | null;
	/** Minutes. */
	runtime: number | null;
	season_number: number;
	show_id: number;
	still_path: string | null;
	vote_average: number;
	vote_count: number;
}

export interface Episode extends EpisodeSummary {
	crew: Crew[];
	guest_stars: GuestStar[];
}

/** `tvEpisodes.details()` leaves out the id of the show. */
export type EpisodeDetails = Omit<Episode, "show_id">;

export interface Season {
	air_date: string | null;
	episode_count: number;
	id: number;
	name: string;
	overview: string;
	poster_path: string | null;
	/** Season 0 holds the specials. */
	season_number: number;
	vote_average: number;
}

export interface SeasonDetails extends Omit<Season, "episode_count"> {
	_id: string;
	episodes: Episode[];
	networks: Network[];
}

export interface TvShowDetails extends Omit<TV, "genre_ids"> {
	created_by: CreatedBy[];
	episode_run_time: number[];
	genres: Genre[];
	/** Empty when there is none. */
	homepage: string;
	in_production: boolean;
	languages: string[];
	last_air_date: string | null;
	last_episode_to_air: EpisodeSummary | null;
	networks: Network[];
	next_episode_to_air: EpisodeSummary | null;
	number_of_episodes: number | null;
	number_of_seasons: number;
	production_companies: Company[];
	production_countries: ProductionCountry[];
	seasons: Season[];
	spoken_languages: SpokenLanguage[];
	status: string;
	tagline: string;
	type: string;
}

export interface ContentRating {
	descriptors: string[];
	iso_3166_1: string;
	rating: string;
}

export interface EpisodeGroup {
	description: string;
	episode_count: number;
	group_count: number;
	id: string;
	name: string;
	network: Network | null;
	type: number;
}

export interface EpisodeGroupDetails extends EpisodeGroup {
	groups: {
		episodes: (EpisodeSummary & { order: number })[];
		id: string;
		locked: boolean;
		name: string;
		order: number;
	}[];
}

export interface ScreenedEpisode {
	id: number;
	/** Missing for some episodes. */
	episode_number?: number;
	season_number: number;
}

export interface TvExternalIds {
	id: number;
	facebook_id: string | null;
	freebase_id: string | null;
	freebase_mid: string | null;
	imdb_id: string | null;
	instagram_id: string | null;
	tvdb_id: number | null;
	tvrage_id: number | null;
	twitter_id: string | null;
	wikidata_id: string | null;
}

export type SeasonExternalIds = Pick<
	TvExternalIds,
	| "id"
	| "freebase_id"
	| "freebase_mid"
	| "tvdb_id"
	| "tvrage_id"
	| "wikidata_id"
>;

export type EpisodeExternalIds = SeasonExternalIds &
	Pick<TvExternalIds, "imdb_id">;

export interface TvTranslationData {
	homepage: string;
	name: string;
	overview: string;
	tagline: string;
}

/** Seasons and episodes only have a translated name and overview. */
export type SeasonTranslationData = Pick<
	TvTranslationData,
	"name" | "overview"
>;

export interface SeasonImages {
	id: number;
	posters: Image[];
}

export interface EpisodeImages {
	id: number;
	stills: Image[];
}

/** Episodes can only be rated, not favorited. */
export type EpisodeAccountStates = Pick<AccountStates, "id" | "rated">;

export interface SeasonAccountState {
	id: number;
	episode_number: number;
	rated: RatingState;
}

export type TvRecommendation = TV & { media_type: "tv" };

/** What `append` can add to `tvShows.details()`. */
export interface TvShowAppends {
	account_states: Omit<AccountStates, "id">;
	aggregate_credits: Omit<AggregateCredits, "id">;
	alternative_titles: Omit<ResultsOf<AlternativeTitle>, "id">;
	changes: Changes;
	content_ratings: Omit<ResultsOf<ContentRating>, "id">;
	credits: Omit<Credits, "id">;
	episode_groups: Omit<ResultsOf<EpisodeGroup>, "id">;
	external_ids: Omit<TvExternalIds, "id">;
	images: Omit<Images, "id">;
	keywords: Omit<ResultsOf<Keyword>, "id">;
	lists: Omit<PageOf<MediaList>, "id">;
	recommendations: Page<TvRecommendation>;
	reviews: Omit<PageOf<Review>, "id">;
	screened_theatrically: Omit<ResultsOf<ScreenedEpisode>, "id">;
	similar: Page<TV>;
	translations: Omit<Translations<TvTranslationData>, "id">;
	videos: Omit<Videos, "id">;
	"watch/providers": Omit<WatchProviders, "id">;
	/** Missing when the show has no such season. */
	[season: `season/${number}`]: Omit<SeasonDetails, "id"> | undefined;
}

/** What `append` can add to `tvSeasons.details()`. */
export interface SeasonAppends {
	account_states: Omit<ResultsOf<SeasonAccountState>, "id">;
	aggregate_credits: Omit<AggregateCredits, "id">;
	credits: Omit<Credits, "id">;
	external_ids: Omit<SeasonExternalIds, "id">;
	images: Omit<SeasonImages, "id">;
	translations: Omit<Translations<SeasonTranslationData>, "id">;
	videos: Omit<Videos, "id">;
	"watch/providers": Omit<WatchProviders, "id">;
}

/** What `append` can add to `tvEpisodes.details()`. */
export interface EpisodeAppends {
	account_states: Omit<EpisodeAccountStates, "id">;
	credits: Omit<EpisodeCredits, "id">;
	external_ids: Omit<EpisodeExternalIds, "id">;
	images: Omit<EpisodeImages, "id">;
	translations: Omit<Translations<SeasonTranslationData>, "id">;
	videos: Omit<Videos, "id">;
}
