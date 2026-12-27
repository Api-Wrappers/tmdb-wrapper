import type {
	AccountStates,
	AnySessionOptions,
	ChangeOptions,
	Changes,
	CountryReleaseDates,
	DatedMoviePage,
	DetailsOptions,
	ImageOptions,
	Images,
	LanguageOptions,
	ListOptions,
	MediaList,
	Movie,
	MovieAlternativeTitles,
	MovieAppends,
	MovieCredits,
	MovieDetails,
	MovieExternalIds,
	MovieKeywords,
	MovieRecommendation,
	MovieTranslationData,
	Page,
	PageOf,
	RegionListOptions,
	ResultsOf,
	Review,
	StatusResponse,
	TMDBRequestOptions,
	Translations,
	VideoOptions,
	Videos,
	WatchProviders,
	WithAppends,
} from "../types";
import { Endpoint } from "./Endpoint";

/** Movies: details, credits, images, and the popular, upcoming, and other lists. */
export class MoviesEndpoint extends Endpoint {
	/** Pass `append` to load more in the same request. The result type follows. */
	details<const TKey extends keyof MovieAppends = never>(
		id: number,
		options?: DetailsOptions<TKey>,
	): Promise<WithAppends<MovieDetails, MovieAppends, TKey>> {
		return this.http.send("GET", `/movie/${id}`, {
			options,
			defaults: ["language"],
		});
	}

	/** The signed-in user's rating, favorite, and watchlist state for a movie. */
	accountStates(
		id: number,
		options?: AnySessionOptions,
	): Promise<AccountStates> {
		return this.http.send("GET", `/movie/${id}/account_states`, {
			options,
			defaults: ["anySession"],
		});
	}

	/** Rates a movie from 0.5 to 10, in steps of 0.5. */
	addRating(
		id: number,
		value: number,
		options?: AnySessionOptions,
	): Promise<StatusResponse> {
		return this.http.send("POST", `/movie/${id}/rating`, {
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
		return this.http.send("DELETE", `/movie/${id}/rating`, {
			options,
			defaults: ["anySession"],
		});
	}

	/** Titles used in other countries. */
	alternativeTitles(
		id: number,
		options?: TMDBRequestOptions & { country?: string },
	): Promise<MovieAlternativeTitles> {
		return this.http.send("GET", `/movie/${id}/alternative_titles`, {
			options,
		});
	}

	/** Recent edits to a movie. The last 24 hours by default. */
	changes(id: number, options?: ChangeOptions): Promise<Changes> {
		return this.http.send("GET", `/movie/${id}/changes`, { options });
	}

	/** Cast and crew. */
	credits(id: number, options?: LanguageOptions): Promise<MovieCredits> {
		return this.http.send("GET", `/movie/${id}/credits`, {
			options,
			defaults: ["language"],
		});
	}

	/** Ids on IMDb, Wikidata, and social networks. */
	externalIds(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<MovieExternalIds> {
		return this.http.send("GET", `/movie/${id}/external_ids`, { options });
	}

	/** Backdrops, logos, and posters. Every language unless you pass one. */
	images(id: number, options?: ImageOptions): Promise<Images> {
		return this.http.send("GET", `/movie/${id}/images`, { options });
	}

	/** Keywords. */
	keywords(id: number, options?: TMDBRequestOptions): Promise<MovieKeywords> {
		return this.http.send("GET", `/movie/${id}/keywords`, { options });
	}

	/** User lists that contain a movie. */
	lists(id: number, options?: ListOptions): Promise<PageOf<MediaList>> {
		return this.http.send("GET", `/movie/${id}/lists`, {
			options,
			defaults: ["language"],
		});
	}

	/** Movies TMDB recommends to people who liked this one. */
	recommendations(
		id: number,
		options?: ListOptions,
	): Promise<Page<MovieRecommendation>> {
		return this.http.send("GET", `/movie/${id}/recommendations`, {
			options,
			defaults: ["language"],
		});
	}

	/** Release dates and certifications by country. */
	releaseDates(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<ResultsOf<CountryReleaseDates>> {
		return this.http.send("GET", `/movie/${id}/release_dates`, { options });
	}

	/** User reviews. */
	reviews(id: number, options?: ListOptions): Promise<PageOf<Review>> {
		return this.http.send("GET", `/movie/${id}/reviews`, {
			options,
			defaults: ["language"],
		});
	}

	/** Movies with similar genres and keywords. */
	similar(id: number, options?: ListOptions): Promise<Page<Movie>> {
		return this.http.send("GET", `/movie/${id}/similar`, {
			options,
			defaults: ["language"],
		});
	}

	/** Titles and overviews in every language. */
	translations(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<Translations<MovieTranslationData>> {
		return this.http.send("GET", `/movie/${id}/translations`, { options });
	}

	/** Trailers, teasers, and clips. */
	videos(id: number, options?: VideoOptions): Promise<Videos> {
		return this.http.send("GET", `/movie/${id}/videos`, {
			options,
			defaults: ["language"],
		});
	}

	/** Where to watch, by country. Data by JustWatch, which must be credited. */
	watchProviders(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<WatchProviders> {
		return this.http.send("GET", `/movie/${id}/watch/providers`, { options });
	}

	/** The movie added most recently. Often incomplete. */
	latest(options?: TMDBRequestOptions): Promise<MovieDetails> {
		return this.http.send("GET", "/movie/latest", { options });
	}

	/** Movies in theatres now. */
	nowPlaying(options?: RegionListOptions): Promise<DatedMoviePage> {
		return this.http.send("GET", "/movie/now_playing", {
			options,
			defaults: ["language", "region"],
		});
	}

	/** Popular movies. */
	popular(options?: RegionListOptions): Promise<Page<Movie>> {
		return this.http.send("GET", "/movie/popular", {
			options,
			defaults: ["language", "region"],
		});
	}

	/** The highest rated movies. */
	topRated(options?: RegionListOptions): Promise<Page<Movie>> {
		return this.http.send("GET", "/movie/top_rated", {
			options,
			defaults: ["language", "region"],
		});
	}

	/** Movies coming to theatres. */
	upcoming(options?: RegionListOptions): Promise<DatedMoviePage> {
		return this.http.send("GET", "/movie/upcoming", {
			options,
			defaults: ["language", "region"],
		});
	}
}
