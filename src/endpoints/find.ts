import type { ExternalSource, FindResults, LanguageOptions } from "../types";
import { Endpoint } from "./Endpoint";

/** Look things up by their id on another site. */
export class FindEndpoint extends Endpoint {
	/** Finds movies, shows, seasons, episodes, and people by an external id. */
	byId(
		externalId: string | number,
		options: LanguageOptions & { external_source: ExternalSource },
	): Promise<FindResults> {
		return this.http.send("GET", `/find/${encodeURIComponent(externalId)}`, {
			options,
			defaults: ["language"],
		});
	}

	/** Finds a title (`tt0137523`) or person (`nm0000093`) by IMDb id. */
	byImdbId(imdbId: string, options?: LanguageOptions): Promise<FindResults> {
		return this.byId(imdbId, { ...options, external_source: "imdb_id" });
	}

	/** Finds a show, season, or episode by TheTVDB id. */
	byTvdbId(
		tvdbId: string | number,
		options?: LanguageOptions,
	): Promise<FindResults> {
		return this.byId(tvdbId, { ...options, external_source: "tvdb_id" });
	}
}
