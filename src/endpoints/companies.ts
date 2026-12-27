import type {
	AlternativeName,
	CompanyDetails,
	Logos,
	ResultsOf,
	TMDBRequestOptions,
} from "../types";
import { Endpoint } from "./Endpoint";

/** Production companies. */
export class CompaniesEndpoint extends Endpoint {
	/** Headquarters, homepage, and logo. */
	details(id: number, options?: TMDBRequestOptions): Promise<CompanyDetails> {
		return this.http.send("GET", `/company/${id}`, { options });
	}

	/** Other names. */
	alternativeNames(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<ResultsOf<AlternativeName>> {
		return this.http.send("GET", `/company/${id}/alternative_names`, {
			options,
		});
	}

	/** Logos. */
	images(id: number, options?: TMDBRequestOptions): Promise<Logos> {
		return this.http.send("GET", `/company/${id}/images`, { options });
	}
}
