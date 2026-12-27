/**
 * Typechecks real TMDB responses against the declared result types. Reports
 * fields that are missing, nullable, renamed, or not declared yet.
 * Needs TMDB_ACCESS_TOKEN.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { samples } from "../live/samples";
import { TMDB } from "../src";

const ROOT = join(import.meta.dir, "..");
const OUT_DIR = join(ROOT, ".live-types");
/** Keeps the compiler fast without losing the variety within a list. */
const MAX_ITEMS = 60;

const accessToken = process.env.TMDB_ACCESS_TOKEN;
if (!accessToken) {
	console.log("Skipped: TMDB_ACCESS_TOKEN is not set.");
	process.exit(0);
}

const tmdb = new TMDB(accessToken);
const files = await Promise.all(
	Object.entries(samples).map(async ([name, call]) => {
		const data = JSON.stringify(
			await call(tmdb),
			(_, value) => (Array.isArray(value) ? value.slice(0, MAX_ITEMS) : value),
			"\t",
		);
		return [
			`${name}.ts`,
			`import type { samples } from "../live/samples";\nexport const data: Awaited<ReturnType<typeof samples.${name}>> = ${data};\n`,
		] as const;
	}),
);
await tmdb.dispose();

rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR);
for (const [name, source] of files) writeFileSync(join(OUT_DIR, name), source);
writeFileSync(
	join(OUT_DIR, "tsconfig.json"),
	JSON.stringify({
		extends: "../tsconfig.json",
		compilerOptions: { noEmit: true },
		include: ["*.ts"],
	}),
);

const tsc = Bun.spawnSync(["bunx", "tsc", "-p", OUT_DIR, "--pretty", "false"], {
	cwd: ROOT,
});
rmSync(OUT_DIR, { recursive: true, force: true });

if (tsc.exitCode !== 0) {
	console.error(tsc.stdout.toString());
	process.exit(1);
}
console.log(`${files.length} live responses match their types.`);
