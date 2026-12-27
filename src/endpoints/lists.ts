import type {
	CreateListBody,
	CreateListResponse,
	LanguageOptions,
	ListDetails,
	ListItemStatus,
	ListOptions,
	SessionOptions,
	StatusResponse,
} from "../types";
import { Endpoint } from "./Endpoint";

/** User-made movie lists. Changing one needs a session. */
export class ListsEndpoint extends Endpoint {
	/** A list and one page of its items. */
	details(listId: number, options?: ListOptions): Promise<ListDetails> {
		return this.http.send("GET", `/list/${listId}`, {
			options,
			defaults: ["language"],
		});
	}

	/** Whether a movie is on the list. */
	itemStatus(
		listId: number,
		options: LanguageOptions & { movie_id: number },
	): Promise<ListItemStatus> {
		return this.http.send("GET", `/list/${listId}/item_status`, {
			options,
			defaults: ["language"],
		});
	}

	/** Creates an empty list. */
	create(
		body: CreateListBody,
		options?: SessionOptions,
	): Promise<CreateListResponse> {
		return this.http.send("POST", "/list", {
			options,
			defaults: ["session"],
			body,
		});
	}

	/** Adds a movie. */
	addMovie(
		listId: number,
		movieId: number,
		options?: SessionOptions,
	): Promise<StatusResponse> {
		return this.http.send("POST", `/list/${listId}/add_item`, {
			options,
			defaults: ["session"],
			body: { media_id: movieId },
		});
	}

	/** Removes a movie. */
	removeMovie(
		listId: number,
		movieId: number,
		options?: SessionOptions,
	): Promise<StatusResponse> {
		return this.http.send("POST", `/list/${listId}/remove_item`, {
			options,
			defaults: ["session"],
			body: { media_id: movieId },
		});
	}

	/** Removes every item. */
	clear(
		listId: number,
		options: SessionOptions & { confirm: true },
	): Promise<StatusResponse> {
		return this.http.send("POST", `/list/${listId}/clear`, {
			options,
			defaults: ["session"],
		});
	}

	/** Deletes the list. */
	delete(listId: number, options?: SessionOptions): Promise<StatusResponse> {
		return this.http.send("DELETE", `/list/${listId}`, {
			options,
			defaults: ["session"],
		});
	}
}
