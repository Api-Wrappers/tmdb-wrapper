import type {
	Configuration,
	DepartmentJobs,
	Language,
	LanguageOptions,
	Region,
	Timezone,
	TMDBRequestOptions,
} from "../types";
import { Endpoint } from "./Endpoint";

/** Reference data. It rarely changes, so cache it. */
export class ConfigurationEndpoint extends Endpoint {
	/** Image sizes and change keys. */
	getCurrent(options?: TMDBRequestOptions): Promise<Configuration> {
		return this.http.send("GET", "/configuration", { options });
	}

	/** Countries. */
	countries(options?: LanguageOptions): Promise<Region[]> {
		return this.http.send("GET", "/configuration/countries", {
			options,
			defaults: ["language"],
		});
	}

	/** Departments and their jobs. */
	jobs(options?: TMDBRequestOptions): Promise<DepartmentJobs[]> {
		return this.http.send("GET", "/configuration/jobs", { options });
	}

	/** Languages. */
	languages(options?: TMDBRequestOptions): Promise<Language[]> {
		return this.http.send("GET", "/configuration/languages", { options });
	}

	/** Languages TMDB is translated into, such as `pt-BR`. */
	primaryTranslations(options?: TMDBRequestOptions): Promise<string[]> {
		return this.http.send("GET", "/configuration/primary_translations", {
			options,
		});
	}

	/** Timezones by country. */
	timezones(options?: TMDBRequestOptions): Promise<Timezone[]> {
		return this.http.send("GET", "/configuration/timezones", { options });
	}
}
