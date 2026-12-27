import type { Changes, Image, PageOf, Translations } from "./common";
import type { CreditedPerson } from "./credits";
import type { Movie } from "./movies";
import type { EpisodeSummary, TV } from "./tv";

export type KnownFor =
	| (Movie & { media_type: "movie" })
	| (TV & { media_type: "tv" });

/** A person as they appear in lists and search results. */
export interface Person extends CreditedPerson {
	known_for: KnownFor[];
}

export interface PersonDetails {
	adult: boolean;
	also_known_as: string[];
	/** Empty when TMDB has none in the requested language. */
	biography: string;
	birthday: string | null;
	deathday: string | null;
	gender: number;
	homepage: string | null;
	id: number;
	imdb_id: string | null;
	known_for_department: string | null;
	name: string;
	place_of_birth: string | null;
	popularity: number;
	profile_path: string | null;
}

interface CastCredit {
	character: string;
	credit_id: string;
}

interface CrewCredit {
	credit_id: string;
	department: string;
	job: string;
}

export type PersonMovieCast = Movie & CastCredit & { order: number };
export type PersonMovieCrew = Movie & CrewCredit;

export type PersonTvCast = TV &
	CastCredit & {
		episode_count: number;
		first_credit_air_date: string | null;
	};
/** The episode fields are missing for people credited on the show as a whole. */
export type PersonTvCrew = TV &
	CrewCredit & {
		episode_count?: number;
		first_credit_air_date?: string | null;
	};

export interface PersonMovieCredits {
	id: number;
	cast: PersonMovieCast[];
	crew: PersonMovieCrew[];
}

export interface PersonTvCredits {
	id: number;
	cast: PersonTvCast[];
	crew: PersonTvCrew[];
}

/** Check `media_type` to tell movies from TV shows. */
export interface PersonCombinedCredits {
	id: number;
	cast: (
		| (PersonMovieCast & { media_type: "movie" })
		| (PersonTvCast & { media_type: "tv" })
	)[];
	crew: (
		| (PersonMovieCrew & { media_type: "movie" })
		| (PersonTvCrew & { media_type: "tv" })
	)[];
}

export interface PersonExternalIds {
	id: number;
	facebook_id: string | null;
	freebase_id: string | null;
	freebase_mid: string | null;
	imdb_id: string | null;
	instagram_id: string | null;
	tiktok_id: string | null;
	tvrage_id: number | null;
	twitter_id: string | null;
	wikidata_id: string | null;
	youtube_id: string | null;
}

export interface PersonImages {
	id: number;
	profiles: Image[];
}

interface TaggedImageBase extends Image {
	id: string;
	image_type: string;
}

export type TaggedImage =
	| (TaggedImageBase & {
			media_type: "movie";
			media: Movie & { media_type: "movie" };
	  })
	| (TaggedImageBase & {
			media_type: "tv";
			media:
				| (TV & { media_type: "tv" })
				| (EpisodeSummary & { media_type: "tv_episode" });
	  });

export interface PersonTranslationData {
	biography: string;
	name: string;
	primary: boolean;
}

/** What `append` can add to `people.details()`. */
export interface PersonAppends {
	changes: Changes;
	combined_credits: Omit<PersonCombinedCredits, "id">;
	external_ids: Omit<PersonExternalIds, "id">;
	images: Omit<PersonImages, "id">;
	movie_credits: Omit<PersonMovieCredits, "id">;
	tagged_images: Omit<PageOf<TaggedImage>, "id">;
	translations: Omit<Translations<PersonTranslationData>, "id">;
	tv_credits: Omit<PersonTvCredits, "id">;
}
