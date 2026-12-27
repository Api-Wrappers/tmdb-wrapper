import type {
	ApiPlugin,
	ClientConfig,
	RateLimitPluginOptions,
	RetryConfig,
} from "@api-wrappers/api-core";

export interface TMDBSession {
	/** Used by account, list, and rating methods that aren't given a session. */
	sessionId?: string;
	/** Used for ratings when there is no `sessionId`. */
	guestSessionId?: string;
}

export interface TMDBClientConfig
	extends TMDBSession,
		Pick<
			ClientConfig,
			| "deadlineMs"
			| "defaultHeaders"
			| "fetch"
			| "logger"
			| "timeoutMs"
			| "transport"
		> {
	/** TMDB's "API Read Access Token". Takes precedence over `apiKey`. */
	accessToken?: string;
	/** TMDB's "API Key", which is sent in the URL. Prefer `accessToken`. */
	apiKey?: string;
	/**
	 * Point this at your own proxy to keep credentials out of a browser bundle.
	 * No credentials are needed when it is set.
	 */
	baseUrl?: string;
	/**
	 * Default for methods that take a `language`, except `images()`, where a
	 * language hides every other image.
	 */
	language?: string;
	/** Default for methods that take a `region`. */
	region?: string;
	/** Merged over the default of 3 attempts, 300 ms apart and doubling. */
	retry?: Partial<RetryConfig>;
	/**
	 * Defaults to TMDB's limits of about 40 requests a second and 20 open
	 * requests, shared by every client in the process. Options given here are
	 * merged over those defaults and apply to this client only. `false` turns the
	 * limiter off.
	 */
	rateLimit?: RateLimitPluginOptions | false;
	plugins?: ApiPlugin[];
}
