import type { QueryParams, QueryPrimitive } from "@api-wrappers/api-core";

export type ParamValue =
	| QueryPrimitive
	| readonly QueryPrimitive[]
	| { or: readonly QueryPrimitive[] }
	| undefined;

/** TMDB reads a comma as "and" and a pipe as "or". */
function formatValue(value: ParamValue): QueryPrimitive | undefined {
	if (typeof value !== "object") return value;
	const text =
		"or" in value ? value.or.join("|") : (value as unknown[]).join(",");
	return text === "" ? undefined : text;
}

export function toQueryParams(params: Record<string, ParamValue>): QueryParams {
	return Object.fromEntries(
		Object.entries(params).map(([name, value]) => [
			name === "append" ? "append_to_response" : name,
			formatValue(value),
		]),
	);
}
