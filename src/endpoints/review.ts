import type { ReviewDetails, TMDBRequestOptions } from "../types";
import { Endpoint } from "./Endpoint";

/** Reviews. */
export class ReviewEndpoint extends Endpoint {
	/** A review by id. */
	details(id: string, options?: TMDBRequestOptions): Promise<ReviewDetails> {
		return this.http.send("GET", `/review/${encodeURIComponent(id)}`, {
			options,
		});
	}
}
