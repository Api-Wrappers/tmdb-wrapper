import type {
	Keyword,
	ListOptions,
	Movie,
	PageOf,
	TMDBRequestOptions,
} from "../types";
import { Endpoint } from "./Endpoint";

/** Keywords. */
export class KeywordsEndpoint extends Endpoint {
	/** A keyword by id. */
	details(id: number, options?: TMDBRequestOptions): Promise<Keyword> {
		return this.http.send("GET", `/keyword/${id}`, { options });
	}

	/** Movies with a keyword. `discover.movie({ with_keywords })` can filter them further. */
	belongingMovies(
		id: number,
		options?: ListOptions & { include_adult?: boolean },
	): Promise<PageOf<Movie>> {
		return this.http.send("GET", `/keyword/${id}/movies`, {
			options,
			defaults: ["language"],
		});
	}
}
