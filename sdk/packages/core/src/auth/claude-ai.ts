/**
 * Anthropic Claude.ai OAuth flow
 * Mirrors the approach used by Claude Code CLI for browser-based sign-in.
 * Requires a claude.ai Pro/Max/Team subscription.
 */

import { startLocalOAuthServer } from "./server";
import { getProofKey } from "./utils";

export const CLAUDE_AI_OAUTH_CONFIG = {
	authorizationEndpoint: "https://claude.ai/oauth/authorize",
	tokenEndpoint: "https://api.anthropic.com/oauth/token",
	clientId: "9d1c250a-e61b-44d9-88ed-5944d1962f5e", // Claude Code CLI client_id (public)
	redirectUri: "http://localhost:54545/auth/callback",
	scopes: "org:create_api_key",
	callbackPort: 54545,
	refreshBufferMs: 5 * 60 * 1000,
	httpTimeoutMs: 30 * 1000,
} as const;

export type ClaudeAiCredentials = {
	accessToken: string;
	refreshToken?: string;
	expiresAt?: number;
	email?: string;
	accountId?: string;
};

export type ClaudeAiLoginOptions = {
	openUrl: (url: string) => Promise<void>;
	timeoutMs?: number;
};

export async function loginClaudeAi(options: ClaudeAiLoginOptions): Promise<ClaudeAiCredentials> {
	const { verifier, challenge } = await getProofKey();
	const state = Math.random().toString(36).slice(2);

	const authUrl = new URL(CLAUDE_AI_OAUTH_CONFIG.authorizationEndpoint);
	authUrl.searchParams.set("client_id", CLAUDE_AI_OAUTH_CONFIG.clientId);
	authUrl.searchParams.set("response_type", "code");
	authUrl.searchParams.set("redirect_uri", CLAUDE_AI_OAUTH_CONFIG.redirectUri);
	authUrl.searchParams.set("scope", CLAUDE_AI_OAUTH_CONFIG.scopes);
	authUrl.searchParams.set("code_challenge", challenge);
	authUrl.searchParams.set("code_challenge_method", "S256");
	authUrl.searchParams.set("state", state);

	// Start local callback server and open browser simultaneously
	const [code] = await Promise.all([
		startLocalOAuthServer({
			ports: [CLAUDE_AI_OAUTH_CONFIG.callbackPort],
			callbackPath: "/auth/callback",
			expectedState: state,
			timeoutMs: options.timeoutMs ?? 120_000,
		}),
		options.openUrl(authUrl.toString()),
	]);

	// Exchange authorization code for tokens
	const tokenRes = await fetch(CLAUDE_AI_OAUTH_CONFIG.tokenEndpoint, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			grant_type: "authorization_code",
			client_id: CLAUDE_AI_OAUTH_CONFIG.clientId,
			code,
			redirect_uri: CLAUDE_AI_OAUTH_CONFIG.redirectUri,
			code_verifier: verifier,
		}),
		signal: AbortSignal.timeout(CLAUDE_AI_OAUTH_CONFIG.httpTimeoutMs),
	});

	if (!tokenRes.ok) {
		const body = await tokenRes.text().catch(() => "");
		throw new Error(`Claude.ai token exchange failed (${tokenRes.status}): ${body}`);
	}

	const tokenData = (await tokenRes.json()) as {
		access_token?: string;
		refresh_token?: string;
		expires_in?: number;
	};

	if (!tokenData.access_token) {
		throw new Error("Claude.ai token response missing access_token");
	}

	return {
		accessToken: tokenData.access_token,
		refreshToken: tokenData.refresh_token,
		expiresAt: tokenData.expires_in ? Date.now() + tokenData.expires_in * 1000 : undefined,
	};
}

export async function refreshClaudeAiToken(refreshToken: string): Promise<ClaudeAiCredentials> {
	const res = await fetch(CLAUDE_AI_OAUTH_CONFIG.tokenEndpoint, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			grant_type: "refresh_token",
			client_id: CLAUDE_AI_OAUTH_CONFIG.clientId,
			refresh_token: refreshToken,
		}),
		signal: AbortSignal.timeout(CLAUDE_AI_OAUTH_CONFIG.httpTimeoutMs),
	});

	if (!res.ok) {
		throw new Error(`Claude.ai token refresh failed (${res.status})`);
	}

	const data = (await res.json()) as { access_token?: string; refresh_token?: string; expires_in?: number };
	if (!data.access_token) {
		throw new Error("Claude.ai refresh response missing access_token");
	}

	return {
		accessToken: data.access_token,
		refreshToken: data.refresh_token ?? refreshToken,
		expiresAt: data.expires_in ? Date.now() + data.expires_in * 1000 : undefined,
	};
}
