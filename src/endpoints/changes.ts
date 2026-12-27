import type { ChangedMedia, ChangeOptions, Page } from "../types";
import { Endpoint } from "./Endpoint";

/** Ids of everything that changed recently. The last 24 hours by default. */
export class ChangesEndpoint extends Endpoint {
	/** Changed movies. */
	movies(options?: ChangeOptions): Promise<Page<ChangedMedia>> {
		return this.http.send("GET", "/movie/changes", { options });
	}

	/** Changed people. */
	person(options?: ChangeOptions): Promise<Page<ChangedMedia>> {
		return this.http.send("GET", "/person/changes", { options });
	}

	/** Changed TV shows. */
	tv(options?: ChangeOptions): Promise<Page<ChangedMedia>> {
		return this.http.send("GET", "/tv/changes", { options });
	}
}
