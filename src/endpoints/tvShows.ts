import type {
	AccountStates,
	AggregateCredits,
	AlternativeTitle,
	AnySessionOptions,
	ChangeOptions,
	Changes,
	ContentRating,
	Credits,
	DetailsOptions,
	EpisodeGroup,
	ImageOptions,
	Images,
	Keyword,
	LanguageOptions,
	ListOptions,
	MediaList,
	Page,
	PageOf,
	ResultsOf,
	Review,
	ScreenedEpisode,
	StatusResponse,
	TimezoneListOptions,
	TMDBRequestOptions,
	Translations,
	TV,
	TvExternalIds,
	TvRecommendation,
	TvShowAppends,
	TvShowDetails,
	TvTranslationData,
	VideoOptions,
	Videos,
	WatchProviders,
	WithAppends,
} from "../types";
import { Endpoint } from "./Endpoint";

/** TV shows: details, credits, images, and the popular, airing, and other lists. */
export class TvShowsEndpoint extends Endpoint {
	/** Pass `append` to load more in the same request. The result type follows. */
	details<const TKey extends keyof TvShowAppends = never>(
		id: number,
		options?: DetailsOptions<TKey>,
	): Promise<WithAppends<TvShowDetails, TvShowAppends, TKey>> {
		return this.http.send("GET", `/tv/${id}`, {
			options,
			defaults: ["language"],
		});
	}

	/** The signed-in user's rating, favorite, and watchlist state for a show. */
	accountStates(
		id: number,
		options?: AnySessionOptions,
	): Promise<AccountStates> {
		return this.http.send("GET", `/tv/${id}/account_states`, {
			options,
			defaults: ["anySession"],
		});
	}

	/** Rates a show from 0.5 to 10, in steps of 0.5. */
	addRating(
		id: number,
		value: number,
		options?: AnySessionOptions,
	): Promise<StatusResponse> {
		return this.http.send("POST", `/tv/${id}/rating`, {
			options,
			defaults: ["anySession"],
			body: { value },
		});
	}

	/** Removes the rating. */
	deleteRating(
		id: number,
		options?: AnySessionOptions,
	): Promise<StatusResponse> {
		return this.http.send("DELETE", `/tv/${id}/rating`, {
			options,
			defaults: ["anySession"],
		});
	}

	/** Cast and crew of every season, with episode counts. */
	aggregateCredits(
		id: number,
		options?: LanguageOptions,
	): Promise<AggregateCredits> {
		return this.http.send("GET", `/tv/${id}/aggregate_credits`, {
			options,
			defaults: ["language"],
		});
	}

	/** Titles used in other countries. */
	alternativeTitles(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<ResultsOf<AlternativeTitle>> {
		return this.http.send("GET", `/tv/${id}/alternative_titles`, { options });
	}

	/** Recent edits to a show. The last 24 hours by default. */
	changes(id: number, options?: ChangeOptions): Promise<Changes> {
		return this.http.send("GET", `/tv/${id}/changes`, { options });
	}

	/** Age ratings by country. */
	contentRatings(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<ResultsOf<ContentRating>> {
		return this.http.send("GET", `/tv/${id}/content_ratings`, { options });
	}

	/** Cast and crew of the latest season. See `aggregateCredits()` for all of them. */
	credits(id: number, options?: LanguageOptions): Promise<Credits> {
		return this.http.send("GET", `/tv/${id}/credits`, {
			options,
			defaults: ["language"],
		});
	}

	/** Other ways to order the episodes, such as by DVD release. */
	episodeGroups(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<ResultsOf<EpisodeGroup>> {
		return this.http.send("GET", `/tv/${id}/episode_groups`, { options });
	}

	/** Ids on IMDb, TheTVDB, Wikidata, and social networks. */
	externalIds(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<TvExternalIds> {
		return this.http.send("GET", `/tv/${id}/external_ids`, { options });
	}

	/** Backdrops, logos, and posters. Every language unless you pass one. */
	images(id: number, options?: ImageOptions): Promise<Images> {
		return this.http.send("GET", `/tv/${id}/images`, { options });
	}

	/** Keywords. */
	keywords(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<ResultsOf<Keyword>> {
		return this.http.send("GET", `/tv/${id}/keywords`, { options });
	}

	/** User lists that contain a show. */
	lists(id: number, options?: ListOptions): Promise<PageOf<MediaList>> {
		return this.http.send("GET", `/tv/${id}/lists`, {
			options,
			defaults: ["language"],
		});
	}

	/** Shows TMDB recommends to people who liked this one. */
	recommendations(
		id: number,
		options?: ListOptions,
	): Promise<Page<TvRecommendation>> {
		return this.http.send("GET", `/tv/${id}/recommendations`, {
			options,
			defaults: ["language"],
		});
	}

	/** User reviews. */
	reviews(id: number, options?: ListOptions): Promise<PageOf<Review>> {
		return this.http.send("GET", `/tv/${id}/reviews`, {
			options,
			defaults: ["language"],
		});
	}

	/** Episodes that were shown in a theatre. */
	screenedTheatrically(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<ResultsOf<ScreenedEpisode>> {
		return this.http.send("GET", `/tv/${id}/screened_theatrically`, {
			options,
		});
	}

	/** Shows with similar genres and keywords. */
	similar(id: number, options?: ListOptions): Promise<Page<TV>> {
		return this.http.send("GET", `/tv/${id}/similar`, {
			options,
			defaults: ["language"],
		});
	}

	/** Names and overviews in every language. */
	translations(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<Translations<TvTranslationData>> {
		return this.http.send("GET", `/tv/${id}/translations`, { options });
	}

	/** Trailers, teasers, and clips. */
	videos(id: number, options?: VideoOptions): Promise<Videos> {
		return this.http.send("GET", `/tv/${id}/videos`, {
			options,
			defaults: ["language"],
		});
	}

	/** Where to watch, by country. Data by JustWatch, which must be credited. */
	watchProviders(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<WatchProviders> {
		return this.http.send("GET", `/tv/${id}/watch/providers`, { options });
	}

	/** The show added most recently. Often incomplete. */
	latest(options?: TMDBRequestOptions): Promise<TvShowDetails> {
		return this.http.send("GET", "/tv/latest", { options });
	}

	/** Shows with an episode today. */
	airingToday(options?: TimezoneListOptions): Promise<Page<TV>> {
		return this.http.send("GET", "/tv/airing_today", {
			options,
			defaults: ["language"],
		});
	}

	/** Shows with an episode in the next 7 days. */
	onTheAir(options?: TimezoneListOptions): Promise<Page<TV>> {
		return this.http.send("GET", "/tv/on_the_air", {
			options,
			defaults: ["language"],
		});
	}

	/** Popular shows. */
	popular(options?: ListOptions): Promise<Page<TV>> {
		return this.http.send("GET", "/tv/popular", {
			options,
			defaults: ["language"],
		});
	}

	/** The highest rated shows. */
	topRated(options?: ListOptions): Promise<Page<TV>> {
		return this.http.send("GET", "/tv/top_rated", {
			options,
			defaults: ["language"],
		});
	}
}
