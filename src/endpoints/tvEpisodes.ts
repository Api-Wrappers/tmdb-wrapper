import type {
	AnySessionOptions,
	ChangeOptions,
	Changes,
	DetailsOptions,
	EpisodeAccountStates,
	EpisodeAppends,
	EpisodeCredits,
	EpisodeDetails,
	EpisodeExternalIds,
	EpisodeImages,
	ImageOptions,
	LanguageOptions,
	SeasonTranslationData,
	StatusResponse,
	TMDBRequestOptions,
	Translations,
	VideoOptions,
	Videos,
	WithAppends,
} from "../types";
import { Endpoint } from "./Endpoint";

export interface EpisodeSelection {
	tvShowID: number;
	seasonNumber: number;
	episodeNumber: number;
}

const episodePath = ({
	tvShowID,
	seasonNumber,
	episodeNumber,
}: EpisodeSelection) =>
	`/tv/${tvShowID}/season/${seasonNumber}/episode/${episodeNumber}`;

/** TV episodes. */
export class TvEpisodesEndpoint extends Endpoint {
	/** Pass `append` to load more in the same request. The result type follows. */
	details<const TKey extends keyof EpisodeAppends = never>(
		episode: EpisodeSelection,
		options?: DetailsOptions<TKey>,
	): Promise<WithAppends<EpisodeDetails, EpisodeAppends, TKey>> {
		return this.http.send("GET", episodePath(episode), {
			options,
			defaults: ["language"],
		});
	}

	/** The signed-in user's rating of an episode. */
	accountStates(
		episode: EpisodeSelection,
		options?: AnySessionOptions,
	): Promise<EpisodeAccountStates> {
		return this.http.send("GET", `${episodePath(episode)}/account_states`, {
			options,
			defaults: ["anySession"],
		});
	}

	/** Rates an episode from 0.5 to 10, in steps of 0.5. */
	addRating(
		episode: EpisodeSelection,
		value: number,
		options?: AnySessionOptions,
	): Promise<StatusResponse> {
		return this.http.send("POST", `${episodePath(episode)}/rating`, {
			options,
			defaults: ["anySession"],
			body: { value },
		});
	}

	/** Removes the rating. */
	deleteRating(
		episode: EpisodeSelection,
		options?: AnySessionOptions,
	): Promise<StatusResponse> {
		return this.http.send("DELETE", `${episodePath(episode)}/rating`, {
			options,
			defaults: ["anySession"],
		});
	}

	/** Recent edits. Takes the `id` of the episode, not its number. */
	changes(episodeId: number, options?: ChangeOptions): Promise<Changes> {
		return this.http.send("GET", `/tv/episode/${episodeId}/changes`, {
			options,
		});
	}

	/** Cast, crew, and guest stars. */
	credits(
		episode: EpisodeSelection,
		options?: LanguageOptions,
	): Promise<EpisodeCredits> {
		return this.http.send("GET", `${episodePath(episode)}/credits`, {
			options,
			defaults: ["language"],
		});
	}

	/** Ids on IMDb, TheTVDB, Wikidata, and Freebase. */
	externalIds(
		episode: EpisodeSelection,
		options?: TMDBRequestOptions,
	): Promise<EpisodeExternalIds> {
		return this.http.send("GET", `${episodePath(episode)}/external_ids`, {
			options,
		});
	}

	/** Stills. Every language unless you pass one. */
	images(
		episode: EpisodeSelection,
		options?: ImageOptions,
	): Promise<EpisodeImages> {
		return this.http.send("GET", `${episodePath(episode)}/images`, { options });
	}

	/** Names and overviews in every language. */
	translations(
		episode: EpisodeSelection,
		options?: TMDBRequestOptions,
	): Promise<Translations<SeasonTranslationData>> {
		return this.http.send("GET", `${episodePath(episode)}/translations`, {
			options,
		});
	}

	/** Trailers, teasers, and clips. */
	videos(episode: EpisodeSelection, options?: VideoOptions): Promise<Videos> {
		return this.http.send("GET", `${episodePath(episode)}/videos`, {
			options,
			defaults: ["language"],
		});
	}
}
