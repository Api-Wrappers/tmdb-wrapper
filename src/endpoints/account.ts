import type {
	AccountDetails,
	AccountList,
	AccountListsOptions,
	AccountMediaOptions,
	FavoriteBody,
	Movie,
	Page,
	RatedEpisode,
	RatedMovie,
	RatedTvShow,
	SessionOptions,
	StatusResponse,
	TV,
	WatchlistBody,
} from "../types";
import { Endpoint } from "./Endpoint";

/** The account of a signed-in user. Every method needs a session. */
export class AccountEndpoint extends Endpoint {
	/** Profile and preferences. */
	details(
		accountId: number,
		options?: SessionOptions,
	): Promise<AccountDetails> {
		return this.http.send("GET", `/account/${accountId}`, {
			options,
			defaults: ["session"],
		});
	}

	/** Adds or removes a favorite. */
	addFavorite(
		accountId: number,
		body: FavoriteBody,
		options?: SessionOptions,
	): Promise<StatusResponse> {
		return this.http.send("POST", `/account/${accountId}/favorite`, {
			options,
			defaults: ["session"],
			body,
		});
	}

	/** Adds or removes a watchlist item. */
	addToWatchlist(
		accountId: number,
		body: WatchlistBody,
		options?: SessionOptions,
	): Promise<StatusResponse> {
		return this.http.send("POST", `/account/${accountId}/watchlist`, {
			options,
			defaults: ["session"],
			body,
		});
	}

	/** Favorite movies. */
	favoriteMovies(
		accountId: number,
		options?: AccountMediaOptions,
	): Promise<Page<Movie>> {
		return this.http.send("GET", `/account/${accountId}/favorite/movies`, {
			options,
			defaults: ["language", "session"],
		});
	}

	/** Favorite TV shows. */
	favoriteTv(
		accountId: number,
		options?: AccountMediaOptions,
	): Promise<Page<TV>> {
		return this.http.send("GET", `/account/${accountId}/favorite/tv`, {
			options,
			defaults: ["language", "session"],
		});
	}

	/** Lists the account created. */
	lists(
		accountId: number,
		options?: AccountListsOptions,
	): Promise<Page<AccountList>> {
		return this.http.send("GET", `/account/${accountId}/lists`, {
			options,
			defaults: ["session"],
		});
	}

	/** Movies the account rated. */
	ratedMovies(
		accountId: number,
		options?: AccountMediaOptions,
	): Promise<Page<RatedMovie>> {
		return this.http.send("GET", `/account/${accountId}/rated/movies`, {
			options,
			defaults: ["language", "session"],
		});
	}

	/** TV shows the account rated. */
	ratedTv(
		accountId: number,
		options?: AccountMediaOptions,
	): Promise<Page<RatedTvShow>> {
		return this.http.send("GET", `/account/${accountId}/rated/tv`, {
			options,
			defaults: ["language", "session"],
		});
	}

	/** Episodes the account rated. */
	ratedTvEpisodes(
		accountId: number,
		options?: AccountMediaOptions,
	): Promise<Page<RatedEpisode>> {
		return this.http.send("GET", `/account/${accountId}/rated/tv/episodes`, {
			options,
			defaults: ["language", "session"],
		});
	}

	/** Movies on the watchlist. */
	watchlistMovies(
		accountId: number,
		options?: AccountMediaOptions,
	): Promise<Page<Movie>> {
		return this.http.send("GET", `/account/${accountId}/watchlist/movies`, {
			options,
			defaults: ["language", "session"],
		});
	}

	/** TV shows on the watchlist. */
	watchlistTv(
		accountId: number,
		options?: AccountMediaOptions,
	): Promise<Page<TV>> {
		return this.http.send("GET", `/account/${accountId}/watchlist/tv`, {
			options,
			defaults: ["language", "session"],
		});
	}
}
