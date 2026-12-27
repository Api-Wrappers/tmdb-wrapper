import type { TMDBHttpClient } from "../client/TMDBHttpClient";

/** Base class of the endpoint groups. */
export abstract class Endpoint {
	constructor(protected readonly http: TMDBHttpClient) {}
}
