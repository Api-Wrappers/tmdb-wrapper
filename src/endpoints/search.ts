import type {
	Collection,
	CollectionSearchOptions,
	Company,
	Keyword,
	MediaResult,
	MediaSearchOptions,
	Movie,
	MovieSearchOptions,
	Page,
	Person,
	SearchOptions,
	TV,
	TvSearchOptions,
} from "../types";
import { Endpoint } from "./Endpoint";

/** Search by name. */
export class SearchEndpoint extends Endpoint {
	/** Movie collections. */
	collections(options: CollectionSearchOptions): Promise<Page<Collection>> {
		return this.http.send("GET", "/search/collection", {
			options,
			defaults: ["language", "region"],
		});
	}

	/** Production companies. */
	companies(options: SearchOptions): Promise<Page<Company>> {
		return this.http.send("GET", "/search/company", { options });
	}

	/** Keywords. */
	keywords(options: SearchOptions): Promise<Page<Keyword>> {
		return this.http.send("GET", "/search/keyword", { options });
	}

	/** Movies, by original, translated, or alternative title. */
	movies(options: MovieSearchOptions): Promise<Page<Movie>> {
		return this.http.send("GET", "/search/movie", {
			options,
			defaults: ["language", "region"],
		});
	}

	/** Movies, shows, and people in one list. */
	multi(options: MediaSearchOptions): Promise<Page<MediaResult>> {
		return this.http.send("GET", "/search/multi", {
			options,
			defaults: ["language"],
		});
	}

	/** People. */
	people(options: MediaSearchOptions): Promise<Page<Person>> {
		return this.http.send("GET", "/search/person", {
			options,
			defaults: ["language"],
		});
	}

	/** TV shows, by original, translated, or alternative name. */
	tv(options: TvSearchOptions): Promise<Page<TV>> {
		return this.http.send("GET", "/search/tv", {
			options,
			defaults: ["language"],
		});
	}
}
