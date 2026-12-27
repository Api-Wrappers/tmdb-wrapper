import type {
	DiscoverMovieOptions,
	DiscoverTvOptions,
	Movie,
	Page,
	TV,
} from "../types";
import { Endpoint } from "./Endpoint";

/** Find movies and shows by genre, rating, date, and other filters. */
export class DiscoverEndpoint extends Endpoint {
	/** Movies that match every filter. */
	movie(options?: DiscoverMovieOptions): Promise<Page<Movie>> {
		return this.http.send("GET", "/discover/movie", {
			options,
			defaults: ["language", "region"],
		});
	}

	/** TV shows that match every filter. */
	tvShow(options?: DiscoverTvOptions): Promise<Page<TV>> {
		return this.http.send("GET", "/discover/tv", {
			options,
			defaults: ["language"],
		});
	}
}
