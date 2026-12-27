import {
	AccountEndpoint,
	AuthenticationEndpoint,
	CertificationEndpoint,
	ChangesEndpoint,
	CollectionsEndpoint,
	CompaniesEndpoint,
	ConfigurationEndpoint,
	CreditsEndpoint,
	DiscoverEndpoint,
	FindEndpoint,
	GenreEndpoint,
	GuestSessionsEndpoint,
	KeywordsEndpoint,
	ListsEndpoint,
	MoviesEndpoint,
	NetworksEndpoint,
	PeopleEndpoint,
	ReviewEndpoint,
	SearchEndpoint,
	TrendingEndpoint,
	TvEpisodeGroupsEndpoint,
	TvEpisodesEndpoint,
	TvSeasonsEndpoint,
	TvShowsEndpoint,
	WatchProvidersEndpoint,
} from "../endpoints";
import type { TMDBSession } from "./config";
import { TMDBHttpClient } from "./TMDBHttpClient";

/** A TMDB v3 client with every endpoint group. */
export class TMDB extends TMDBHttpClient {
	readonly account = new AccountEndpoint(this);
	readonly authentication = new AuthenticationEndpoint(this);
	readonly certification = new CertificationEndpoint(this);
	readonly changes = new ChangesEndpoint(this);
	readonly collections = new CollectionsEndpoint(this);
	readonly companies = new CompaniesEndpoint(this);
	readonly configuration = new ConfigurationEndpoint(this);
	readonly credits = new CreditsEndpoint(this);
	readonly discover = new DiscoverEndpoint(this);
	readonly find = new FindEndpoint(this);
	readonly genre = new GenreEndpoint(this);
	readonly guestSessions = new GuestSessionsEndpoint(this);
	readonly keywords = new KeywordsEndpoint(this);
	readonly lists = new ListsEndpoint(this);
	readonly movies = new MoviesEndpoint(this);
	readonly networks = new NetworksEndpoint(this);
	readonly people = new PeopleEndpoint(this);
	readonly review = new ReviewEndpoint(this);
	readonly search = new SearchEndpoint(this);
	readonly trending = new TrendingEndpoint(this);
	readonly tvEpisodeGroups = new TvEpisodeGroupsEndpoint(this);
	readonly tvEpisodes = new TvEpisodesEndpoint(this);
	readonly tvSeasons = new TvSeasonsEndpoint(this);
	readonly tvShows = new TvShowsEndpoint(this);
	readonly watchProviders = new WatchProvidersEndpoint(this);

	/**
	 * A client that acts for one user, for account, list, and rating methods.
	 * Shares its connection with this one, so disposing either disposes both.
	 */
	withSession(session: TMDBSession): TMDB {
		return new TMDB(...this.argsForSession(session));
	}
}
