import type { Movie } from "./movies";
import type { EpisodeSummary, TV } from "./tv";

export interface AccountDetails {
	avatar: {
		gravatar: { hash: string };
		tmdb: { avatar_path: string | null };
	};
	id: number;
	include_adult: boolean;
	iso_3166_1: string;
	iso_639_1: string;
	name: string;
	username: string;
}

/** A list created by the account. */
export interface AccountList {
	description: string;
	favorite_count: number;
	id: number;
	iso_639_1: string;
	item_count: number;
	list_type: string;
	name: string;
	poster_path: string | null;
}

export type Rated<T> = T & { rating: number };
export type RatedMovie = Rated<Movie>;
export type RatedTvShow = Rated<TV>;
export type RatedEpisode = Rated<EpisodeSummary>;

export interface FavoriteBody {
	media_type: "movie" | "tv";
	media_id: number;
	favorite: boolean;
}

export interface WatchlistBody {
	media_type: "movie" | "tv";
	media_id: number;
	watchlist: boolean;
}

export interface GuestSession {
	success: boolean;
	guest_session_id: string;
	expires_at: string;
}

export interface RequestToken {
	success: boolean;
	request_token: string;
	expires_at: string;
}

export interface Session {
	success: boolean;
	session_id: string;
}

export interface LoginBody {
	username: string;
	password: string;
	request_token: string;
}
