import type { Certifications, TMDBRequestOptions } from "../types";
import { Endpoint } from "./Endpoint";

/** Age ratings and what they mean, by country. */
export class CertificationEndpoint extends Endpoint {
	/** Movie certifications. */
	movies(options?: TMDBRequestOptions): Promise<Certifications> {
		return this.http.send("GET", "/certification/movie/list", { options });
	}

	/** TV certifications. */
	tv(options?: TMDBRequestOptions): Promise<Certifications> {
		return this.http.send("GET", "/certification/tv/list", { options });
	}
}
