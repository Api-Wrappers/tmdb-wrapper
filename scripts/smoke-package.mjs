/** Installs the packed package in an empty project and runs it on Node and Bun. */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// npm and bun are `.cmd` files on Windows, which only start through a shell.
const shell = process.platform === "win32";
const consumer = mkdtempSync(join(tmpdir(), "tmdb-wrapper-"));
const run = (command, args) =>
	execFileSync(command, args, { cwd: consumer, stdio: "inherit", shell });

const useClient = `
const client = new TMDB({
	accessToken: "test-token",
	fetch: async () => Response.json({ title: "Fight Club" }),
});
const movie = client.movies.details(550).then((movie) => {
	if (movie.title !== "Fight Club") throw new Error("Unexpected response");
	return client.dispose();
});
`;

try {
	const output = execFileSync(
		"npm",
		[
			"pack",
			"--json",
			"--pack-destination",
			shell ? `"${consumer}"` : consumer,
		],
		{ encoding: "utf8", shell },
	);
	const [{ filename }] = JSON.parse(output);

	writeFileSync(join(consumer, "package.json"), '{ "private": true }');
	writeFileSync(
		join(consumer, "esm.mjs"),
		`import { TMDB } from "@api-wrappers/tmdb-wrapper";${useClient}await movie;\n`,
	);
	writeFileSync(
		join(consumer, "cjs.cjs"),
		`const { TMDB } = require("@api-wrappers/tmdb-wrapper");${useClient}`,
	);
	run("npm", ["install", "--ignore-scripts", "--no-audit", `./${filename}`]);
	run("node", ["esm.mjs"]);
	run("node", ["cjs.cjs"]);
	run("bun", ["esm.mjs"]);
	console.log("The packed package works with ESM, CommonJS, and Bun.");
} finally {
	rmSync(consumer, { recursive: true, force: true });
}
