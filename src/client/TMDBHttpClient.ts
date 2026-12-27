import {
	type ApiPlugin,
	type BaseHttpClient,
	createClient,
	createRateLimitPlugin,
	type HttpMethod,
	type RateLimitPluginOptions,
	type RequestOptions,
} from "@api-wrappers/api-core";
import type { TMDBRequestOptions } from "../types";
import type { TMDBClientConfig, TMDBSession } from "./config";
import { assertCredentials, explainError } from "./errors";
import { type ParamValue, toQueryParams } from "./query";

const TMDB_API = "https://api.themoviedb.org/3";

const DEFAULT_RATE_LIMIT: RateLimitPluginOptions = {
	maxConcurrent: 20,
	intervalMs: 1000,
	maxRequestsPerInterval: 40,
};

/** TMDB counts requests per IP address, however many clients send them. */
let sharedLimiter: ApiPlugin | undefined;

/** Client settings a method falls back on when its options leave them out. */
type Default = "anySession" | "language" | "region" | "session";

interface Operation {
	options?: TMDBRequestOptions;
	defaults?: readonly Default[];
	body?: unknown;
}

/** Sends requests for the endpoint groups. */
export class TMDBHttpClient {
	// Private fields keep the credentials out of `console.log(client)`.
	readonly #config: TMDBClientConfig;
	readonly #core: BaseHttpClient;

	/** Takes a read access token, or a config object. */
	constructor(input: string | TMDBClientConfig, core?: BaseHttpClient) {
		this.#config = typeof input === "string" ? { accessToken: input } : input;
		assertCredentials(this.#config);
		this.#core = core ?? createCore(this.#config);
	}

	/**
	 * Sends a request to any TMDB v3 path, for what the endpoint groups don't
	 * cover. Only adds credentials, not the client's default language or session.
	 */
	request<T = unknown>(path: string, options: RequestOptions = {}): Promise<T> {
		const { accessToken, apiKey } = this.#config;
		return this.#core.request<T>(path, {
			...options,
			...(apiKey && !accessToken
				? { query: { ...options.query, api_key: apiKey } }
				: {}),
			detectError: (context) =>
				options.detectError?.(context) ?? explainError(context),
		});
	}

	/** Used by the endpoint groups. Options become query parameters. */
	send<T>(
		method: HttpMethod,
		path: string,
		{ options = {}, defaults = [], body }: Operation = {},
	): Promise<T> {
		const { cache, deadlineMs, signal, tags, timeoutMs, ...params } = options;
		const query: Record<string, ParamValue> = { ...params };
		for (const [name, value] of this.defaultParams(defaults, params)) {
			query[name] ??= value;
		}
		return this.request<T>(path, {
			cache,
			deadlineMs,
			signal,
			tags,
			timeoutMs,
			method,
			body,
			query: toQueryParams(query),
		});
	}

	/** Frees timers and plugin resources. */
	dispose(): Promise<void> {
		return this.#core.dispose();
	}

	/** Constructor arguments for a client that shares this connection. */
	protected argsForSession({
		sessionId,
		guestSessionId,
	}: TMDBSession): [TMDBClientConfig, BaseHttpClient] {
		return [{ ...this.#config, sessionId, guestSessionId }, this.#core];
	}

	private defaultParams(
		defaults: readonly Default[],
		params: { session_id?: string; guest_session_id?: string },
	): [name: string, value: string | undefined][] {
		const { guestSessionId, language, region, sessionId } = this.#config;
		return defaults.flatMap((name): [string, string | undefined][] => {
			if (name === "language") return [["language", language]];
			if (name === "region") return [["region", region]];
			if (params.session_id ?? params.guest_session_id) return [];
			return sessionId || name === "session"
				? [["session_id", sessionId]]
				: [["guest_session_id", guestSessionId]];
		});
	}
}

function createCore(config: TMDBClientConfig): BaseHttpClient {
	const {
		accessToken,
		apiKey: _apiKey,
		baseUrl = TMDB_API,
		defaultHeaders,
		guestSessionId: _guestSessionId,
		language: _language,
		plugins = [],
		rateLimit,
		region: _region,
		retry,
		sessionId: _sessionId,
		...rest
	} = config;
	const headers = new Headers(defaultHeaders);
	if (!headers.has("accept")) headers.set("accept", "application/json");
	if (accessToken) headers.set("authorization", `Bearer ${accessToken}`);

	return createClient({
		...rest,
		baseUrl,
		defaultHeaders: headers,
		retry: { maxAttempts: 3, delayMs: 300, ...retry },
		plugins: [...createLimiter(rateLimit), ...plugins],
	});
}

function createLimiter(options: TMDBClientConfig["rateLimit"]): ApiPlugin[] {
	if (options === false) return [];
	if (options) {
		return [createRateLimitPlugin({ ...DEFAULT_RATE_LIMIT, ...options })];
	}
	sharedLimiter ??= createRateLimitPlugin(DEFAULT_RATE_LIMIT);
	return [sharedLimiter];
}
