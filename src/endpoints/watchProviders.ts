import type {
	LanguageOptions,
	Region,
	WatchProviderListItem,
	WatchProviderOptions,
} from "../types";
import { Endpoint } from "./Endpoint";

/** Streaming services. Data by JustWatch, which must be credited. */
export class WatchProvidersEndpoint extends Endpoint {
	/** Services that carry movies. */
	movie(
		options?: WatchProviderOptions,
	): Promise<{ results: WatchProviderListItem[] }> {
		return this.http.send("GET", "/watch/providers/movie", {
			options,
			defaults: ["language"],
		});
	}

	/** Services that carry TV shows. */
	tv(
		options?: WatchProviderOptions,
	): Promise<{ results: WatchProviderListItem[] }> {
		return this.http.send("GET", "/watch/providers/tv", {
			options,
			defaults: ["language"],
		});
	}

	/** Countries with watch data. */
	regions(options?: LanguageOptions): Promise<{ results: Region[] }> {
		return this.http.send("GET", "/watch/providers/regions", {
			options,
			defaults: ["language"],
		});
	}
}
