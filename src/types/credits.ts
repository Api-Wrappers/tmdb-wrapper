import type { Movie } from "./movies";
import type { EpisodeSummary, Season, TV } from "./tv";

/** Someone in the cast or crew of a title. */
export interface CreditedPerson {
	adult: boolean;
	gender: number;
	id: number;
	known_for_department: string;
	name: string;
	original_name: string;
	popularity: number;
	profile_path: string | null;
}

export interface Cast extends CreditedPerson {
	/** Empty when unknown. */
	character: string;
	credit_id: string;
	order: number;
}

export interface MovieCast extends Cast {
	cast_id: number;
}

export type GuestStar = Cast;

export interface Crew extends CreditedPerson {
	credit_id: string;
	department: string;
	job: string;
}

export interface Credits {
	id: number;
	cast: Cast[];
	crew: Crew[];
}

export interface MovieCredits {
	id: number;
	cast: MovieCast[];
	crew: Crew[];
}

export interface EpisodeCredits extends Credits {
	guest_stars: GuestStar[];
}

export interface CastRole {
	character: string;
	credit_id: string;
	episode_count: number;
}

export interface CrewJob {
	credit_id: string;
	episode_count: number;
	job: string;
}

export interface AggregateCast extends CreditedPerson {
	order: number;
	roles: CastRole[];
	total_episode_count: number;
}

export interface AggregateCrew extends CreditedPerson {
	department: string;
	jobs: CrewJob[];
	total_episode_count: number;
}

/** Everyone who worked on a show or season, with their episode counts. */
export interface AggregateCredits {
	id: number;
	cast: AggregateCast[];
	crew: AggregateCrew[];
}

interface CreditBase {
	credit_type: "cast" | "crew";
	department: string;
	id: string;
	job: string;
	person: CreditedPerson & { media_type: "person" };
}

export type CreditDetails =
	| (CreditBase & {
			media_type: "movie";
			media: Movie & { media_type: "movie"; character?: string };
	  })
	| (CreditBase & {
			media_type: "tv";
			media: TV & {
				media_type: "tv";
				character?: string;
				episodes: (EpisodeSummary & { media_type: "tv_episode" })[];
				seasons: (Season & { media_type: "tv_season"; show_id: number })[];
			};
	  });
