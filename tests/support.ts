import {
	createMockTransport,
	jsonResponse,
	type MockHandler,
} from "@api-wrappers/api-core/testing";
import { TMDB, type TMDBClientConfig } from "../src";

type Reply = Response | MockHandler | object;

/** A client whose requests get `replies` in order, the last one repeating. */
export function setup(
	replies: Reply[] = [{}],
	config: Partial<TMDBClientConfig> = {},
) {
	let answered = 0;
	const transport = createMockTransport((request) => {
		const reply = replies[Math.min(answered++, replies.length - 1)];
		if (reply instanceof Response) return reply.clone();
		if (typeof reply === "function") return (reply as MockHandler)(request);
		return jsonResponse(reply);
	});
	const tmdb = new TMDB({
		accessToken: "token",
		rateLimit: false,
		retry: { delayMs: 1 },
		transport,
		...config,
	});
	return {
		tmdb,
		requests: transport.requests,
		/** Query parameters of the last request, without the unset ones. */
		get query() {
			const query = transport.requests.at(-1)?.query ?? {};
			return Object.fromEntries(
				Object.entries(query).filter(([, value]) => value !== undefined),
			);
		},
	};
}

export const failure = (
	status: number,
	status_code: number,
	status_message: string,
	headers?: Record<string, string>,
) =>
	jsonResponse(
		{ success: false, status_code, status_message },
		{ status, headers },
	);
