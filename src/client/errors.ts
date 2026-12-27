import {
	type ApiError,
	AuthError,
	isApiError,
	isPlainObject,
	type ResponseContext,
} from "@api-wrappers/api-core";
import type { TMDBClientConfig } from "./config";

/**
 * TMDB's own code for a failed request, such as 34 for a missing resource. See
 * https://developer.themoviedb.org/docs/errors.
 */
export function getTMDBStatusCode(error: unknown): number | undefined {
	if (!isApiError(error) || !isPlainObject(error.responseBody))
		return undefined;
	const { status_code } = error.responseBody;
	return typeof status_code === "number" ? status_code : undefined;
}

/** Adds TMDB's explanation to the message of a failed request. */
export function explainError({
	error,
}: Pick<ResponseContext, "error">): ApiError | undefined {
	if (!isApiError(error)) return undefined;
	if (isPlainObject(error.responseBody)) {
		const reason = error.responseBody.status_message;
		if (typeof reason === "string" && reason !== "") {
			error.message += `: ${reason}`;
		}
	}
	return error;
}

export function assertCredentials({
	accessToken,
	apiKey,
	baseUrl,
}: TMDBClientConfig): void {
	if (accessToken && /^[0-9a-f]{32}$/i.test(accessToken)) {
		throw new AuthError(
			"This looks like a TMDB API key, not a read access token. Pass it as { apiKey }.",
		);
	}
	if (!accessToken && apiKey?.startsWith("eyJ")) {
		throw new AuthError(
			"This looks like a TMDB read access token, not an API key. Pass it as { accessToken }.",
		);
	}
	if (!accessToken && !apiKey && !baseUrl) {
		throw new AuthError(
			"TMDB needs an accessToken or an apiKey. Get one at https://www.themoviedb.org/settings/api.",
		);
	}
}
