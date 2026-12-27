export const IMAGE_SIZES = {
	backdrop: ["w300", "w780", "w1280", "original"],
	logo: ["w45", "w92", "w154", "w185", "w300", "w500", "original"],
	poster: ["w92", "w154", "w185", "w342", "w500", "w780", "original"],
	profile: ["w45", "w185", "h632", "original"],
	still: ["w92", "w185", "w300", "original"],
} as const;

export type ImageKind = keyof typeof IMAGE_SIZES;

/** Sizes TMDB serves, for one kind of image or for any of them. */
export type ImageSize<TKind extends ImageKind = ImageKind> =
	(typeof IMAGE_SIZES)[TKind][number];

/**
 * The URL of an image, or `null` when there is no path.
 *
 * @example
 * ```ts
 * imageUrl(movie.poster_path, "w342");
 * ```
 */
export function imageUrl(path: string, size?: ImageSize): string;
export function imageUrl(
	path: string | null | undefined,
	size?: ImageSize,
): string | null;
export function imageUrl(
	path: string | null | undefined,
	size: ImageSize = "original",
): string | null {
	return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
