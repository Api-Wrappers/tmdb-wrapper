import type { Genres, LanguageOptions } from "../types";
import { Endpoint } from "./Endpoint";

/** Genre ids and names. They rarely change, so cache them. */
export class GenreEndpoint extends Endpoint {
	/** Movie genres. */
	movies(options?: LanguageOptions): Promise<Genres> {
		return this.http.send("GET", "/genre/movie/list", {
			options,
			defaults: ["language"],
		});
	}

	/** TV genres. */
	tv(options?: LanguageOptions): Promise<Genres> {
		return this.http.send("GET", "/genre/tv/list", {
			options,
			defaults: ["language"],
		});
	}
}
