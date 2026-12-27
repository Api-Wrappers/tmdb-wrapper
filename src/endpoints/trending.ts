import type { ListOptions, Page, TimeWindow, TrendingResults } from "../types";
import { Endpoint } from "./Endpoint";

/** What is trending. */
export class TrendingEndpoint extends Endpoint {
	/** Trending movies, shows, people, or `all` of them, today or this week. */
	trending<TType extends keyof TrendingResults>(
		mediaType: TType,
		timeWindow: TimeWindow,
		options?: ListOptions,
	): Promise<Page<TrendingResults[TType]>> {
		return this.http.send("GET", `/trending/${mediaType}/${timeWindow}`, {
			options,
			defaults: ["language"],
		});
	}
}
