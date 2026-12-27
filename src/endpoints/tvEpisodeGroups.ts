import type { EpisodeGroupDetails, TMDBRequestOptions } from "../types";
import { Endpoint } from "./Endpoint";

/** Alternative episode orders. */
export class TvEpisodeGroupsEndpoint extends Endpoint {
	/** An order from `tvShows.episodeGroups()`, with its episodes. */
	details(
		id: string,
		options?: TMDBRequestOptions,
	): Promise<EpisodeGroupDetails> {
		return this.http.send(
			"GET",
			`/tv/episode_group/${encodeURIComponent(id)}`,
			{ options },
		);
	}
}
