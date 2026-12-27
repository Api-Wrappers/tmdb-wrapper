import type {
	AlternativeName,
	Logos,
	NetworkDetails,
	ResultsOf,
	TMDBRequestOptions,
} from "../types";
import { Endpoint } from "./Endpoint";

/** TV networks. */
export class NetworksEndpoint extends Endpoint {
	/** Headquarters, homepage, and logo. */
	details(id: number, options?: TMDBRequestOptions): Promise<NetworkDetails> {
		return this.http.send("GET", `/network/${id}`, { options });
	}

	/** Other names. */
	alternativeNames(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<ResultsOf<AlternativeName>> {
		return this.http.send("GET", `/network/${id}/alternative_names`, {
			options,
		});
	}

	/** Logos. */
	images(id: number, options?: TMDBRequestOptions): Promise<Logos> {
		return this.http.send("GET", `/network/${id}/images`, { options });
	}
}
