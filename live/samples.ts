import type { TMDB } from "../src";

const MOVIE_APPENDS = [
	"account_states",
	"alternative_titles",
	"changes",
	"credits",
	"external_ids",
	"images",
	"keywords",
	"lists",
	"recommendations",
	"release_dates",
	"reviews",
	"similar",
	"translations",
	"videos",
	"watch/providers",
] as const;
const TV_APPENDS = [
	"account_states",
	"aggregate_credits",
	"alternative_titles",
	"changes",
	"content_ratings",
	"credits",
	"episode_groups",
	"external_ids",
	"images",
	"keywords",
	"lists",
	"recommendations",
	"reviews",
	"screened_theatrically",
	"similar",
	"translations",
	"videos",
	"watch/providers",
	"season/1",
] as const;
const PERSON_APPENDS = [
	"changes",
	"combined_credits",
	"external_ids",
	"images",
	"movie_credits",
	"tagged_images",
	"translations",
	"tv_credits",
] as const;
const SEASON_APPENDS = [
	"account_states",
	"aggregate_credits",
	"credits",
	"external_ids",
	"images",
	"translations",
	"videos",
	"watch/providers",
] as const;
const EPISODE_APPENDS = [
	"account_states",
	"credits",
	"external_ids",
	"images",
	"translations",
	"videos",
] as const;

const movie = (t: TMDB, id: number) =>
	t.movies.details(id, { append: MOVIE_APPENDS });
const show = (t: TMDB, id: number) =>
	t.tvShows.details(id, { append: TV_APPENDS });
const person = (t: TMDB, id: number) =>
	t.people.details(id, { append: PERSON_APPENDS });

const latest = { sort_by: "primary_release_date.desc" } as const;
const undated = {
	include_null_first_air_dates: true,
	sort_by: "first_air_date.asc",
} as const;

/** Real calls whose responses are checked against the declared types. */
export const samples = {
	movie: (t: TMDB) => movie(t, 550),
	movieInCollection: (t: TMDB) => movie(t, 603),
	movieObscure: (t: TMDB) => movie(t, 1000000),
	movieUnreleased: async (t: TMDB) => {
		const page = await t.discover.movie(latest);
		return movie(t, page.results[0]?.id ?? 550);
	},
	movieLatest: (t: TMDB) => t.movies.latest(),
	moviesNowPlaying: (t: TMDB) => t.movies.nowPlaying(),
	moviesPopular: (t: TMDB) => t.movies.popular(),
	moviesDiscovered: (t: TMDB) => t.discover.movie(latest),
	moviesFound: (t: TMDB) => t.search.movies({ query: "untitled", page: 3 }),

	show: (t: TMDB) => show(t, 1396),
	showSpecials: (t: TMDB) => t.tvShows.details(1396, { append: ["season/0"] }),
	showAnime: (t: TMDB) => show(t, 37854),
	showUndated: async (t: TMDB) => {
		const page = await t.discover.tvShow(undated);
		return show(t, page.results[0]?.id ?? 1396);
	},
	showLatest: (t: TMDB) => t.tvShows.latest(),
	showsAiringToday: (t: TMDB) => t.tvShows.airingToday(),
	showsDiscovered: (t: TMDB) => t.discover.tvShow(undated),
	showsFound: (t: TMDB) => t.search.tv({ query: "test", page: 3 }),
	season: (t: TMDB) =>
		t.tvSeasons.details(
			{ tvShowID: 1396, seasonNumber: 1 },
			{ append: SEASON_APPENDS },
		),
	specials: (t: TMDB) =>
		t.tvSeasons.details({ tvShowID: 37854, seasonNumber: 0 }),
	seasons: (t: TMDB) => t.tvSeasons.many(1396, [5, 0]),
	episode: (t: TMDB) =>
		t.tvEpisodes.details(
			{ tvShowID: 1396, seasonNumber: 1, episodeNumber: 1 },
			{ append: EPISODE_APPENDS },
		),
	episodeGroup: async (t: TMDB) => {
		const { results } = await t.tvShows.episodeGroups(37854);
		return t.tvEpisodeGroups.details(results[0]?.id ?? "");
	},

	person: (t: TMDB) => person(t, 287),
	personLatest: (t: TMDB) => t.people.latest(),
	peoplePopular: (t: TMDB) => t.people.popular({ page: 300 }),
	peopleFound: (t: TMDB) => t.search.people({ query: "anna" }),

	searchMulti: (t: TMDB) => t.search.multi({ query: "smith", page: 2 }),
	searchCollections: (t: TMDB) => t.search.collections({ query: "test" }),
	searchCompanies: (t: TMDB) => t.search.companies({ query: "test" }),
	searchKeywords: (t: TMDB) => t.search.keywords({ query: "test" }),
	trending: (t: TMDB) => t.trending.trending("all", "week"),
	trendingPeople: (t: TMDB) => t.trending.trending("person", "day"),
	findMovie: (t: TMDB) => t.find.byImdbId("tt0137523"),
	findPerson: (t: TMDB) => t.find.byImdbId("nm0000093"),
	findEpisode: (t: TMDB) => t.find.byTvdbId(349232),

	changedMovies: (t: TMDB) => t.changes.movies(),
	collection: (t: TMDB) => t.collections.details(2344),
	collectionImages: (t: TMDB) => t.collections.images(2344),
	collectionTranslations: (t: TMDB) => t.collections.translations(2344),
	company: (t: TMDB) => t.companies.details(1),
	companyWithParent: (t: TMDB) => t.companies.details(3),
	companyLogos: (t: TMDB) => t.companies.images(3),
	companyNames: (t: TMDB) => t.companies.alternativeNames(3),
	network: (t: TMDB) => t.networks.details(213),
	configuration: (t: TMDB) => t.configuration.getCurrent(),
	countries: (t: TMDB) => t.configuration.countries(),
	jobs: (t: TMDB) => t.configuration.jobs(),
	languages: (t: TMDB) => t.configuration.languages(),
	timezones: (t: TMDB) => t.configuration.timezones(),
	genres: (t: TMDB) => t.genre.movies(),
	certifications: (t: TMDB) => t.certification.movies(),
	keywordMovies: (t: TMDB) => t.keywords.belongingMovies(1701),
	list: (t: TMDB) => t.lists.details(10),
	listItemStatus: (t: TMDB) => t.lists.itemStatus(10, { movie_id: 550 }),
	watchProviders: (t: TMDB) => t.watchProviders.movie({ watch_region: "GB" }),
	movieCredit: (t: TMDB) => t.credits.getById("52fe4250c3a36847f80149f3"),
	showCredit: async (t: TMDB) => {
		const { cast } = await t.tvShows.credits(1396);
		return t.credits.getById(cast[0]?.credit_id ?? "");
	},
	review: async (t: TMDB) => {
		const { results } = await t.movies.reviews(550);
		return t.review.details(results[0]?.id ?? "");
	},
	credentials: (t: TMDB) => t.authentication.validateKey(),
};
