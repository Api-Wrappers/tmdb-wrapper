import type {
	ChangeOptions,
	Changes,
	DetailsOptions,
	LanguageOptions,
	ListOptions,
	Page,
	PageOf,
	PageOptions,
	Person,
	PersonAppends,
	PersonCombinedCredits,
	PersonDetails,
	PersonExternalIds,
	PersonImages,
	PersonMovieCredits,
	PersonTranslationData,
	PersonTvCredits,
	TaggedImage,
	TMDBRequestOptions,
	Translations,
	WithAppends,
} from "../types";
import { Endpoint } from "./Endpoint";

/** Actors, directors, and other people. */
export class PeopleEndpoint extends Endpoint {
	/** Pass `append` to load more in the same request. The result type follows. */
	details<const TKey extends keyof PersonAppends = never>(
		id: number,
		options?: DetailsOptions<TKey>,
	): Promise<WithAppends<PersonDetails, PersonAppends, TKey>> {
		return this.http.send("GET", `/person/${id}`, {
			options,
			defaults: ["language"],
		});
	}

	/** Recent edits to a person. The last 24 hours by default. */
	changes(id: number, options?: ChangeOptions): Promise<Changes> {
		return this.http.send("GET", `/person/${id}/changes`, { options });
	}

	/** Movie and TV credits together. */
	combinedCredits(
		id: number,
		options?: LanguageOptions,
	): Promise<PersonCombinedCredits> {
		return this.http.send("GET", `/person/${id}/combined_credits`, {
			options,
			defaults: ["language"],
		});
	}

	/** Ids on IMDb, Wikidata, and social networks. */
	externalIds(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<PersonExternalIds> {
		return this.http.send("GET", `/person/${id}/external_ids`, { options });
	}

	/** Profile pictures. */
	images(id: number, options?: TMDBRequestOptions): Promise<PersonImages> {
		return this.http.send("GET", `/person/${id}/images`, { options });
	}

	/** Movie credits. */
	movieCredits(
		id: number,
		options?: LanguageOptions,
	): Promise<PersonMovieCredits> {
		return this.http.send("GET", `/person/${id}/movie_credits`, {
			options,
			defaults: ["language"],
		});
	}

	/** Stills and backdrops the person is tagged in. */
	taggedImages(
		id: number,
		options?: PageOptions,
	): Promise<PageOf<TaggedImage>> {
		return this.http.send("GET", `/person/${id}/tagged_images`, { options });
	}

	/** Biographies in every language. */
	translations(
		id: number,
		options?: TMDBRequestOptions,
	): Promise<Translations<PersonTranslationData>> {
		return this.http.send("GET", `/person/${id}/translations`, { options });
	}

	/** TV credits. */
	tvShowCredits(
		id: number,
		options?: LanguageOptions,
	): Promise<PersonTvCredits> {
		return this.http.send("GET", `/person/${id}/tv_credits`, {
			options,
			defaults: ["language"],
		});
	}

	/** The person added most recently. Often incomplete. */
	latest(options?: TMDBRequestOptions): Promise<PersonDetails> {
		return this.http.send("GET", "/person/latest", { options });
	}

	/** Popular people. */
	popular(options?: ListOptions): Promise<Page<Person>> {
		return this.http.send("GET", "/person/popular", {
			options,
			defaults: ["language"],
		});
	}
}
