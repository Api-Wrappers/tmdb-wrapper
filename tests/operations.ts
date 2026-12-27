import type { TMDB } from "../src";

const language = "en-US";
const page = 2;
const region = "GB";
const session_id = "s";
const guest_session_id = "g";
const any = { session_id, guest_session_id };
const list = { language, page };
const dates = { end_date: "2026-01-02", page, start_date: "2026-01-01" };
const media = { ...list, session_id, sort_by: "created_at.asc" } as const;
const rated = { ...list, sort_by: "created_at.asc" } as const;
const images = { include_image_language: ["en", "null"], language };
const videos = { include_video_language: ["en"], language };
const season = { tvShowID: 1, seasonNumber: 1 };
const episode = { ...season, episodeNumber: 1 };
const discover = {
	...list,
	include_adult: false,
	"vote_average.gte": 1,
	"vote_average.lte": 9,
	"vote_count.gte": 1,
	"vote_count.lte": 9,
	watch_region: region,
	with_companies: 1,
	with_genres: 1,
	with_keywords: 1,
	with_origin_country: "US",
	with_original_language: "en",
	"with_runtime.gte": 1,
	"with_runtime.lte": 9,
	with_watch_monetization_types: "flatrate",
	with_watch_providers: 1,
	without_companies: 1,
	without_genres: 1,
	without_keywords: 1,
	without_watch_providers: 1,
} as const;

/**
 * Every TMDB v3 operation, called with every option it takes.
 * `scripts/check-api.ts` compares this list with TMDB's published schema.
 */
export const operations: Record<string, (tmdb: TMDB) => Promise<unknown>> = {
	"GET /authentication": (t) => t.authentication.validateKey(),
	"GET /authentication/guest_session/new": (t) =>
		t.authentication.createGuestSession(),
	"GET /authentication/token/new": (t) => t.authentication.createRequestToken(),
	"POST /authentication/session/new": (t) =>
		t.authentication.createSession("t"),
	"POST /authentication/session/convert/4": (t) =>
		t.authentication.createSessionFromV4Token("t"),
	"POST /authentication/token/validate_with_login": (t) =>
		t.authentication.validateTokenWithLogin({
			username: "u",
			password: "p",
			request_token: "t",
		}),
	"DELETE /authentication/session": (t) => t.authentication.deleteSession("s"),

	"GET /account/{account_id}": (t) => t.account.details(1, { session_id }),
	"POST /account/{account_id}/favorite": (t) =>
		t.account.addFavorite(
			1,
			{ media_type: "movie", media_id: 1, favorite: true },
			{ session_id },
		),
	"POST /account/{account_id}/watchlist": (t) =>
		t.account.addToWatchlist(
			1,
			{ media_type: "tv", media_id: 1, watchlist: true },
			{ session_id },
		),
	"GET /account/{account_id}/favorite/movies": (t) =>
		t.account.favoriteMovies(1, media),
	"GET /account/{account_id}/favorite/tv": (t) =>
		t.account.favoriteTv(1, media),
	"GET /account/{account_id}/lists": (t) =>
		t.account.lists(1, { page, session_id }),
	"GET /account/{account_id}/rated/movies": (t) =>
		t.account.ratedMovies(1, media),
	"GET /account/{account_id}/rated/tv": (t) => t.account.ratedTv(1, media),
	"GET /account/{account_id}/rated/tv/episodes": (t) =>
		t.account.ratedTvEpisodes(1, media),
	"GET /account/{account_id}/watchlist/movies": (t) =>
		t.account.watchlistMovies(1, media),
	"GET /account/{account_id}/watchlist/tv": (t) =>
		t.account.watchlistTv(1, media),

	"GET /certification/movie/list": (t) => t.certification.movies(),
	"GET /certification/tv/list": (t) => t.certification.tv(),
	"GET /movie/changes": (t) => t.changes.movies(dates),
	"GET /person/changes": (t) => t.changes.person(dates),
	"GET /tv/changes": (t) => t.changes.tv(dates),
	"GET /collection/{collection_id}": (t) =>
		t.collections.details(1, { language }),
	"GET /collection/{collection_id}/images": (t) =>
		t.collections.images(1, images),
	"GET /collection/{collection_id}/translations": (t) =>
		t.collections.translations(1),
	"GET /company/{company_id}": (t) => t.companies.details(1),
	"GET /company/{company_id}/alternative_names": (t) =>
		t.companies.alternativeNames(1),
	"GET /company/{company_id}/images": (t) => t.companies.images(1),
	"GET /configuration": (t) => t.configuration.getCurrent(),
	"GET /configuration/countries": (t) =>
		t.configuration.countries({ language }),
	"GET /configuration/jobs": (t) => t.configuration.jobs(),
	"GET /configuration/languages": (t) => t.configuration.languages(),
	"GET /configuration/primary_translations": (t) =>
		t.configuration.primaryTranslations(),
	"GET /configuration/timezones": (t) => t.configuration.timezones(),
	"GET /credit/{credit_id}": (t) => t.credits.getById("1", { language }),

	"GET /discover/movie": (t) =>
		t.discover.movie({
			...discover,
			certification: "PG",
			"certification.gte": "G",
			"certification.lte": "R",
			certification_country: "US",
			include_video: false,
			"primary_release_date.gte": "2020-01-01",
			"primary_release_date.lte": "2020-01-01",
			primary_release_year: 2020,
			region,
			"release_date.gte": "2020-01-01",
			"release_date.lte": "2020-01-01",
			sort_by: "popularity.desc",
			with_cast: 1,
			with_crew: 1,
			with_people: 1,
			with_release_type: 1,
			year: 2020,
		}),
	"GET /discover/tv": (t) =>
		t.discover.tvShow({
			...discover,
			"air_date.gte": "2020-01-01",
			"air_date.lte": "2020-01-01",
			"first_air_date.gte": "2020-01-01",
			"first_air_date.lte": "2020-01-01",
			first_air_date_year: 2020,
			include_null_first_air_dates: false,
			screened_theatrically: true,
			sort_by: "popularity.desc",
			timezone: "Europe/London",
			with_networks: 1,
			with_status: 1,
			with_type: 1,
		}),
	"GET /find/{external_id}": (t) =>
		t.find.byId("1", { external_source: "imdb_id", language }),
	"GET /genre/movie/list": (t) => t.genre.movies({ language }),
	"GET /genre/tv/list": (t) => t.genre.tv({ language }),
	"GET /guest_session/{guest_session_id}/rated/movies": (t) =>
		t.guestSessions.ratedMovies("1", rated),
	"GET /guest_session/{guest_session_id}/rated/tv": (t) =>
		t.guestSessions.ratedTv("1", rated),
	"GET /guest_session/{guest_session_id}/rated/tv/episodes": (t) =>
		t.guestSessions.ratedTvEpisodes("1", rated),
	"GET /keyword/{keyword_id}": (t) => t.keywords.details(1),
	"GET /keyword/{keyword_id}/movies": (t) =>
		t.keywords.belongingMovies(1, { ...list, include_adult: false }),

	"GET /list/{list_id}": (t) => t.lists.details(1, list),
	"GET /list/{list_id}/item_status": (t) =>
		t.lists.itemStatus(1, { language, movie_id: 1 }),
	"POST /list": (t) =>
		t.lists.create(
			{ name: "n", description: "d", language: "en" },
			{ session_id },
		),
	"POST /list/{list_id}/add_item": (t) =>
		t.lists.addMovie(1, 2, { session_id }),
	"POST /list/{list_id}/remove_item": (t) =>
		t.lists.removeMovie(1, 2, { session_id }),
	"POST /list/{list_id}/clear": (t) =>
		t.lists.clear(1, { confirm: true, session_id }),
	"DELETE /list/{list_id}": (t) => t.lists.delete(1, { session_id }),

	"GET /movie/now_playing": (t) => t.movies.nowPlaying({ ...list, region }),
	"GET /movie/popular": (t) => t.movies.popular({ ...list, region }),
	"GET /movie/top_rated": (t) => t.movies.topRated({ ...list, region }),
	"GET /movie/upcoming": (t) => t.movies.upcoming({ ...list, region }),
	"GET /movie/latest": (t) => t.movies.latest(),
	"GET /movie/{movie_id}": (t) =>
		t.movies.details(1, { append: ["credits"], language }),
	"GET /movie/{movie_id}/account_states": (t) => t.movies.accountStates(1, any),
	"GET /movie/{movie_id}/alternative_titles": (t) =>
		t.movies.alternativeTitles(1, { country: "GB" }),
	"GET /movie/{movie_id}/changes": (t) => t.movies.changes(1, dates),
	"GET /movie/{movie_id}/credits": (t) => t.movies.credits(1, { language }),
	"GET /movie/{movie_id}/external_ids": (t) => t.movies.externalIds(1),
	"GET /movie/{movie_id}/images": (t) => t.movies.images(1, images),
	"GET /movie/{movie_id}/keywords": (t) => t.movies.keywords(1),
	"GET /movie/{movie_id}/lists": (t) => t.movies.lists(1, list),
	"GET /movie/{movie_id}/recommendations": (t) =>
		t.movies.recommendations(1, list),
	"GET /movie/{movie_id}/release_dates": (t) => t.movies.releaseDates(1),
	"GET /movie/{movie_id}/reviews": (t) => t.movies.reviews(1, list),
	"GET /movie/{movie_id}/similar": (t) => t.movies.similar(1, list),
	"GET /movie/{movie_id}/translations": (t) => t.movies.translations(1),
	"GET /movie/{movie_id}/videos": (t) => t.movies.videos(1, videos),
	"GET /movie/{movie_id}/watch/providers": (t) => t.movies.watchProviders(1),
	"POST /movie/{movie_id}/rating": (t) => t.movies.addRating(1, 8, any),
	"DELETE /movie/{movie_id}/rating": (t) => t.movies.deleteRating(1, any),

	"GET /network/{network_id}": (t) => t.networks.details(1),
	"GET /network/{network_id}/alternative_names": (t) =>
		t.networks.alternativeNames(1),
	"GET /network/{network_id}/images": (t) => t.networks.images(1),

	"GET /person/popular": (t) => t.people.popular(list),
	"GET /person/latest": (t) => t.people.latest(),
	"GET /person/{person_id}": (t) =>
		t.people.details(1, { append: ["images"], language }),
	"GET /person/{person_id}/changes": (t) => t.people.changes(1, dates),
	"GET /person/{person_id}/combined_credits": (t) =>
		t.people.combinedCredits(1, { language }),
	"GET /person/{person_id}/external_ids": (t) => t.people.externalIds(1),
	"GET /person/{person_id}/images": (t) => t.people.images(1),
	"GET /person/{person_id}/movie_credits": (t) =>
		t.people.movieCredits(1, { language }),
	"GET /person/{person_id}/tagged_images": (t) =>
		t.people.taggedImages(1, { page }),
	"GET /person/{person_id}/translations": (t) => t.people.translations(1),
	"GET /person/{person_id}/tv_credits": (t) =>
		t.people.tvShowCredits(1, { language }),
	"GET /review/{review_id}": (t) => t.review.details("1"),

	"GET /search/collection": (t) =>
		t.search.collections({ ...list, include_adult: false, query: "q", region }),
	"GET /search/company": (t) => t.search.companies({ page, query: "q" }),
	"GET /search/keyword": (t) => t.search.keywords({ page, query: "q" }),
	"GET /search/movie": (t) =>
		t.search.movies({
			...list,
			include_adult: false,
			primary_release_year: 2020,
			query: "q",
			region,
			year: 2020,
		}),
	"GET /search/multi": (t) =>
		t.search.multi({ ...list, include_adult: false, query: "q" }),
	"GET /search/person": (t) =>
		t.search.people({ ...list, include_adult: false, query: "q" }),
	"GET /search/tv": (t) =>
		t.search.tv({
			...list,
			first_air_date_year: 2020,
			include_adult: false,
			query: "q",
			year: 2020,
		}),
	"GET /trending/all/{time_window}": (t) =>
		t.trending.trending("all", "day", list),
	"GET /trending/movie/{time_window}": (t) =>
		t.trending.trending("movie", "day", list),
	"GET /trending/person/{time_window}": (t) =>
		t.trending.trending("person", "day", list),
	"GET /trending/tv/{time_window}": (t) =>
		t.trending.trending("tv", "day", list),

	"GET /tv/airing_today": (t) =>
		t.tvShows.airingToday({ ...list, timezone: "Europe/London" }),
	"GET /tv/on_the_air": (t) =>
		t.tvShows.onTheAir({ ...list, timezone: "Europe/London" }),
	"GET /tv/popular": (t) => t.tvShows.popular(list),
	"GET /tv/top_rated": (t) => t.tvShows.topRated(list),
	"GET /tv/latest": (t) => t.tvShows.latest(),
	"GET /tv/{series_id}": (t) =>
		t.tvShows.details(1, { append: ["credits"], language }),
	"GET /tv/{series_id}/account_states": (t) => t.tvShows.accountStates(1, any),
	"GET /tv/{series_id}/aggregate_credits": (t) =>
		t.tvShows.aggregateCredits(1, { language }),
	"GET /tv/{series_id}/alternative_titles": (t) =>
		t.tvShows.alternativeTitles(1),
	"GET /tv/{series_id}/changes": (t) => t.tvShows.changes(1, dates),
	"GET /tv/{series_id}/content_ratings": (t) => t.tvShows.contentRatings(1),
	"GET /tv/{series_id}/credits": (t) => t.tvShows.credits(1, { language }),
	"GET /tv/{series_id}/episode_groups": (t) => t.tvShows.episodeGroups(1),
	"GET /tv/{series_id}/external_ids": (t) => t.tvShows.externalIds(1),
	"GET /tv/{series_id}/images": (t) => t.tvShows.images(1, images),
	"GET /tv/{series_id}/keywords": (t) => t.tvShows.keywords(1),
	"GET /tv/{series_id}/lists": (t) => t.tvShows.lists(1, list),
	"GET /tv/{series_id}/recommendations": (t) =>
		t.tvShows.recommendations(1, list),
	"GET /tv/{series_id}/reviews": (t) => t.tvShows.reviews(1, list),
	"GET /tv/{series_id}/screened_theatrically": (t) =>
		t.tvShows.screenedTheatrically(1),
	"GET /tv/{series_id}/similar": (t) => t.tvShows.similar(1, list),
	"GET /tv/{series_id}/translations": (t) => t.tvShows.translations(1),
	"GET /tv/{series_id}/videos": (t) => t.tvShows.videos(1, videos),
	"GET /tv/{series_id}/watch/providers": (t) => t.tvShows.watchProviders(1),
	"POST /tv/{series_id}/rating": (t) => t.tvShows.addRating(1, 8, any),
	"DELETE /tv/{series_id}/rating": (t) => t.tvShows.deleteRating(1, any),

	"GET /tv/{series_id}/season/{season_number}": (t) =>
		t.tvSeasons.details(season, { append: ["credits"], language }),
	"GET /tv/{series_id}/season/{season_number}/account_states": (t) =>
		t.tvSeasons.accountStates(season, any),
	"GET /tv/{series_id}/season/{season_number}/aggregate_credits": (t) =>
		t.tvSeasons.aggregateCredits(season, { language }),
	"GET /tv/season/{season_id}/changes": (t) => t.tvSeasons.changes(1, dates),
	"GET /tv/{series_id}/season/{season_number}/credits": (t) =>
		t.tvSeasons.credits(season, { language }),
	"GET /tv/{series_id}/season/{season_number}/external_ids": (t) =>
		t.tvSeasons.externalIds(season),
	"GET /tv/{series_id}/season/{season_number}/images": (t) =>
		t.tvSeasons.images(season, images),
	"GET /tv/{series_id}/season/{season_number}/translations": (t) =>
		t.tvSeasons.translations(season),
	"GET /tv/{series_id}/season/{season_number}/videos": (t) =>
		t.tvSeasons.videos(season, videos),
	"GET /tv/{series_id}/season/{season_number}/watch/providers": (t) =>
		t.tvSeasons.watchProviders(season, { language }),

	"GET /tv/{series_id}/season/{season_number}/episode/{episode_number}": (t) =>
		t.tvEpisodes.details(episode, { append: ["credits"], language }),
	"GET /tv/{series_id}/season/{season_number}/episode/{episode_number}/account_states":
		(t) => t.tvEpisodes.accountStates(episode, any),
	"GET /tv/episode/{episode_id}/changes": (t) => t.tvEpisodes.changes(1, dates),
	"GET /tv/{series_id}/season/{season_number}/episode/{episode_number}/credits":
		(t) => t.tvEpisodes.credits(episode, { language }),
	"GET /tv/{series_id}/season/{season_number}/episode/{episode_number}/external_ids":
		(t) => t.tvEpisodes.externalIds(episode),
	"GET /tv/{series_id}/season/{season_number}/episode/{episode_number}/images":
		(t) => t.tvEpisodes.images(episode, images),
	"GET /tv/{series_id}/season/{season_number}/episode/{episode_number}/translations":
		(t) => t.tvEpisodes.translations(episode),
	"GET /tv/{series_id}/season/{season_number}/episode/{episode_number}/videos":
		(t) => t.tvEpisodes.videos(episode, videos),
	"POST /tv/{series_id}/season/{season_number}/episode/{episode_number}/rating":
		(t) => t.tvEpisodes.addRating(episode, 8, any),
	"DELETE /tv/{series_id}/season/{season_number}/episode/{episode_number}/rating":
		(t) => t.tvEpisodes.deleteRating(episode, any),
	"GET /tv/episode_group/{tv_episode_group_id}": (t) =>
		t.tvEpisodeGroups.details("1"),

	"GET /watch/providers/regions": (t) => t.watchProviders.regions({ language }),
	"GET /watch/providers/movie": (t) =>
		t.watchProviders.movie({ language, watch_region: region }),
	"GET /watch/providers/tv": (t) =>
		t.watchProviders.tv({ language, watch_region: region }),
};
