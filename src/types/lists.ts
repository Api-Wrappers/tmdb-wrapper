import type { StatusResponse } from "./common";
import type { Movie } from "./movies";
import type { TV } from "./tv";

/** A user's list, without its items. */
export interface MediaList {
	average_rating: number;
	backdrop_path: string | null;
	description: string;
	favorite_count: number;
	id: number;
	iso_3166_1: string;
	iso_639_1: string;
	item_count: number;
	/** Only sent for lists that contain a movie. */
	list_type?: string;
	name: string;
	poster_path: string | null;
	public: boolean;
	revenue: number;
	runtime: number;
	updated_at: string;
}

/** `items` holds one page. Pass `page` for the rest. */
export interface ListDetails
	extends Omit<MediaList, "iso_3166_1" | "list_type"> {
	created_by: string;
	items: ((Movie & { media_type: "movie" }) | (TV & { media_type: "tv" }))[];
	page: number;
	total_pages: number;
	total_results: number;
}

export interface CreateListBody {
	name: string;
	description: string;
	language: string;
}

export interface CreateListResponse extends StatusResponse {
	list_id: number;
}

export interface ListItemStatus {
	id: string;
	item_present: boolean;
}
