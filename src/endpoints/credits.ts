import type { CreditDetails, LanguageOptions } from "../types";
import { Endpoint } from "./Endpoint";

/** Single credits. */
export class CreditsEndpoint extends Endpoint {
	/** A credit by its `credit_id`. */
	getById(id: string, options?: LanguageOptions): Promise<CreditDetails> {
		return this.http.send("GET", `/credit/${encodeURIComponent(id)}`, {
			options,
			defaults: ["language"],
		});
	}
}
