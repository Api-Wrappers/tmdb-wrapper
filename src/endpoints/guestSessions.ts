import type {
	GuestRatedOptions,
	Page,
	RatedEpisode,
	RatedMovie,
	RatedTvShow,
} from "../types";
import { Endpoint } from "./Endpoint";

/** What a guest has rated. */
export class GuestSessionsEndpoint extends Endpoint {
	/** Rated movies. */
	ratedMovies(
		guestSessionId: string,
		options?: GuestRatedOptions,
	): Promise<Page<RatedMovie>> {
		return this.http.send(
			"GET",
			`/guest_session/${encodeURIComponent(guestSessionId)}/rated/movies`,
			{ options, defaults: ["language"] },
		);
	}

	/** Rated TV shows. */
	ratedTv(
		guestSessionId: string,
		options?: GuestRatedOptions,
	): Promise<Page<RatedTvShow>> {
		return this.http.send(
			"GET",
			`/guest_session/${encodeURIComponent(guestSessionId)}/rated/tv`,
			{
				options,
				defaults: ["language"],
			},
		);
	}

	/** Rated episodes. */
	ratedTvEpisodes(
		guestSessionId: string,
		options?: GuestRatedOptions,
	): Promise<Page<RatedEpisode>> {
		return this.http.send(
			"GET",
			`/guest_session/${encodeURIComponent(guestSessionId)}/rated/tv/episodes`,
			{ options, defaults: ["language"] },
		);
	}
}
