import type {
	AggregateCredits,
	AnySessionOptions,
	ChangeOptions,
	Changes,
	Credits,
	DetailsOptions,
	ImageOptions,
	LanguageOptions,
	ResultsOf,
	SeasonAccountState,
	SeasonAppends,
	SeasonDetails,
	SeasonExternalIds,
	SeasonImages,
	SeasonTranslationData,
	TMDBRequestOptions,
	Translations,
	TvShowAppends,
	TvShowDetails,
	VideoOptions,
	Videos,
	WatchProviders,
	WithAppends,
} from "../types";
import { Endpoint } from "./Endpoint";

/** TMDB's limit on `append_to_response`. */
const MAX_APPENDS = 20;

export interface SeasonSelection {
	tvShowID: number;
	seasonNumber: number;
}

const seasonPath = ({ tvShowID, seasonNumber }: SeasonSelection) =>
	`/tv/${tvShowID}/season/${seasonNumber}`;

/** TV seasons. */
export class TvSeasonsEndpoint extends Endpoint {
	/** Pass `append` to load more in the same request. The result type follows. */
	details<const TKey extends keyof SeasonAppends = never>(
		season: SeasonSelection,
		options?: DetailsOptions<TKey>,
	): Promise<WithAppends<SeasonDetails, SeasonAppends, TKey>> {
		return this.http.send("GET", seasonPath(season), {
			options,
			defaults: ["language"],
		});
	}

	/**
	 * Loads several seasons with one request per 20, in the order asked for.
	 * Seasons the show doesn't have are left out.
	 */
	async many(
		tvShowID: number,
		seasonNumbers: readonly number[],
		options?: LanguageOptions,
	): Promise<SeasonDetails[]> {
		const batches = Array.from(
			{ length: Math.ceil(seasonNumbers.length / MAX_APPENDS) },
			(_, index) =>
				seasonNumbers.slice(index * MAX_APPENDS, (index + 1) * MAX_APPENDS),
		);
		const seasons = await Promise.all(
			batches.map((batch) => this.batch(tvShowID, batch, options)),
		);
		return seasons.flat();
	}

	private async batch(
		tvShowID: number,
		seasonNumbers: readonly number[],
		options?: LanguageOptions,
	): Promise<SeasonDetails[]> {
		const append = seasonNumbers.map((number) => `season/${number}` as const);
		const withSeasons: DetailsOptions<string> = { ...options, append };
		const show = await this.http.send<
			WithAppends<TvShowDetails, TvShowAppends, `season/${number}`>
		>("GET", `/tv/${tvShowID}`, {
			options: withSeasons,
			defaults: ["language"],
		});
		return append.flatMap((key) => {
			const season = show[key];
			// TMDB leaves the id out of appended seasons.
			const id = show.seasons.find(
				({ season_number }) => season_number === season?.season_number,
			)?.id;
			return season && id !== undefined ? [{ ...season, id }] : [];
		});
	}

	/** The signed-in user's ratings for each episode. */
	accountStates(
		season: SeasonSelection,
		options?: AnySessionOptions,
	): Promise<ResultsOf<SeasonAccountState>> {
		return this.http.send("GET", `${seasonPath(season)}/account_states`, {
			options,
			defaults: ["anySession"],
		});
	}

	/** Cast and crew of every episode, with episode counts. */
	aggregateCredits(
		season: SeasonSelection,
		options?: LanguageOptions,
	): Promise<AggregateCredits> {
		return this.http.send("GET", `${seasonPath(season)}/aggregate_credits`, {
			options,
			defaults: ["language"],
		});
	}

	/** Recent edits. Takes the `id` of the season, not its number. */
	changes(seasonId: number, options?: ChangeOptions): Promise<Changes> {
		return this.http.send("GET", `/tv/season/${seasonId}/changes`, { options });
	}

	/** Regular cast and crew. */
	credits(
		season: SeasonSelection,
		options?: LanguageOptions,
	): Promise<Credits> {
		return this.http.send("GET", `${seasonPath(season)}/credits`, {
			options,
			defaults: ["language"],
		});
	}

	/** Ids on TheTVDB, Wikidata, and Freebase. */
	externalIds(
		season: SeasonSelection,
		options?: TMDBRequestOptions,
	): Promise<SeasonExternalIds> {
		return this.http.send("GET", `${seasonPath(season)}/external_ids`, {
			options,
		});
	}

	/** Posters. Every language unless you pass one. */
	images(
		season: SeasonSelection,
		options?: ImageOptions,
	): Promise<SeasonImages> {
		return this.http.send("GET", `${seasonPath(season)}/images`, { options });
	}

	/** Names and overviews in every language. */
	translations(
		season: SeasonSelection,
		options?: TMDBRequestOptions,
	): Promise<Translations<SeasonTranslationData>> {
		return this.http.send("GET", `${seasonPath(season)}/translations`, {
			options,
		});
	}

	/** Trailers, teasers, and clips. */
	videos(season: SeasonSelection, options?: VideoOptions): Promise<Videos> {
		return this.http.send("GET", `${seasonPath(season)}/videos`, {
			options,
			defaults: ["language"],
		});
	}

	/** Where to watch, by country. Data by JustWatch, which must be credited. */
	watchProviders(
		season: SeasonSelection,
		options?: LanguageOptions,
	): Promise<WatchProviders> {
		return this.http.send("GET", `${seasonPath(season)}/watch/providers`, {
			options,
			defaults: ["language"],
		});
	}
}
