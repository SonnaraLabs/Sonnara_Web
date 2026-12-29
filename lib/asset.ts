const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a /public path with the deploy base path (needed on GitHub Pages). */
export const asset = (path: string) => `${base}${path}`;

/** Phone-sized and full-sized versions of a /public/images photo. */
export const srcSet = (path: string) => `${asset(path.replace(".webp", "-800.webp"))} 800w, ${asset(path)} 1600w`;
