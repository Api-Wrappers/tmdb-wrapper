import type {
	GuestSession,
	LoginBody,
	RequestToken,
	Session,
	TMDBRequestOptions,
} from "../types";
import { Endpoint } from "./Endpoint";

/** Credential checks, and signing in users. */
export class AuthenticationEndpoint extends Endpoint {
	/** Checks the credentials. Rejects with an `AuthError` when they are wrong. */
	validateKey(options?: TMDBRequestOptions): Promise<{ success: boolean }> {
		return this.http.send("GET", "/authentication", { options });
	}

	/** Starts a guest session, which can rate things without an account. */
	createGuestSession(options?: TMDBRequestOptions): Promise<GuestSession> {
		return this.http.send("GET", "/authentication/guest_session/new", {
			options,
		});
	}

	/** Step 1 of signing in: creates a token for the user to approve. */
	createRequestToken(options?: TMDBRequestOptions): Promise<RequestToken> {
		return this.http.send("GET", "/authentication/token/new", { options });
	}

	/** Step 2 of signing in: the page where the user approves the token. */
	getApprovalUrl(requestToken: string, redirectTo?: string): string {
		const url = new URL(
			`https://www.themoviedb.org/authenticate/${encodeURIComponent(requestToken)}`,
		);
		if (redirectTo) url.searchParams.set("redirect_to", redirectTo);
		return url.href;
	}

	/** Step 3 of signing in: exchanges the approved token for a session. */
	createSession(
		requestToken: string,
		options?: TMDBRequestOptions,
	): Promise<Session> {
		return this.http.send("POST", "/authentication/session/new", {
			options,
			body: { request_token: requestToken },
		});
	}

	/** Creates a session from a v4 user access token. */
	createSessionFromV4Token(
		accessToken: string,
		options?: TMDBRequestOptions,
	): Promise<Session> {
		return this.http.send("POST", "/authentication/session/convert/4", {
			options,
			body: { access_token: accessToken },
		});
	}

	/** Approves a request token with a username and password, in place of step 2. */
	validateTokenWithLogin(
		body: LoginBody,
		options?: TMDBRequestOptions,
	): Promise<RequestToken> {
		return this.http.send("POST", "/authentication/token/validate_with_login", {
			options,
			body,
		});
	}

	/** Signs the user out. */
	deleteSession(
		sessionId: string,
		options?: TMDBRequestOptions,
	): Promise<{ success: boolean }> {
		return this.http.send("DELETE", "/authentication/session", {
			options,
			body: { session_id: sessionId },
		});
	}
}
