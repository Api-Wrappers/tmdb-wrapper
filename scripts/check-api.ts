/**
 * Compares the endpoint groups with TMDB's published schema: every operation
 * must be covered, with every query parameter TMDB lists for it.
 */
import { operations } from "../tests/operations";
import { setup } from "../tests/support";

const SCHEMA_URL = "https://developer.themoviedb.org/openapi/tmdb-api.json";

/** Parameters TMDB accepts, checked against the live API, but doesn't list. */
const UNLISTED = [
	/^GET \/trending\/.* page$/,
	/^GET \/movie\/\{movie_id\}\/videos include_video_language$/,
	/^GET \/tv\/episode\/\{episode_id\}\/changes (end_date|page|start_date)$/,
];

interface Schema {
	paths: Record<
		string,
		Record<string, { parameters?: { in: string; name: string }[] }>
	>;
}

const response = await fetch(SCHEMA_URL);
if (!response.ok) throw new Error(`${SCHEMA_URL} answered ${response.status}`);
const schema = (await response.json()) as Schema;

const published = new Map<string, Set<string>>();
for (const [path, methods] of Object.entries(schema.paths)) {
	for (const [method, operation] of Object.entries(methods)) {
		const query = (operation.parameters ?? []).filter(
			(parameter) => parameter.in === "query",
		);
		published.set(
			`${method.toUpperCase()} ${path.replace(/^\/3/, "")}`,
			new Set(query.map(({ name }) => name)),
		);
	}
}

const problems: string[] = [];
for (const [name, parameters] of published) {
	const call = operations[name];
	if (!call) {
		problems.push(`Not covered: ${name}`);
		continue;
	}
	const mock = setup();
	await call(mock.tmdb);
	const sent = new Set(Object.keys(mock.query));
	for (const parameter of parameters) {
		if (!sent.has(parameter)) problems.push(`Missing: ${name} ${parameter}`);
	}
	for (const parameter of sent) {
		const entry = `${name} ${parameter}`;
		if (!parameters.has(parameter) && !UNLISTED.some((x) => x.test(entry))) {
			problems.push(`Not in the schema: ${entry}`);
		}
	}
}
for (const name of Object.keys(operations)) {
	if (!published.has(name)) problems.push(`Removed by TMDB: ${name}`);
}

if (problems.length > 0) {
	console.error(problems.join("\n"));
	process.exit(1);
}
console.log(`All ${published.size} TMDB operations are covered.`);
