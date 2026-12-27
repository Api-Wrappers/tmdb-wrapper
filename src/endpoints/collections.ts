import type {
	CollectionDetails,
	CollectionImages,
	CollectionTranslationData,
	ImageOptions,
	LanguageOptions,
	TMDBRequestOptions,
	Translations,
} from "../types";
import { Endpoint } from "./Endpoint";

/** Movie collections, such as a trilogy. */
export class CollectionsEndpoint extends Endpoint {
	/** A collection and its movies. */
	details(id: number, options?: LanguageOptions): Promise<CollectionDetails> {
		return this.http.send("GET", `/collection/${id}`, {
			options,
			defaults: ["language"],
		});
	}

	/** Backdrops and posters. Every language unless you pass one. */
	images(id: number, options?: ImageOptions): Promise<CollectionImages> {
		return this.http.send("GET", `/collection/${id}/images`, { options });
	}

	/** Titles and overviews in every language. */
	translations(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<Translations<CollectionTranslationData>> {
		return this.http.send("GET", `/collection/${id}/translations`, { options });
	}
}
