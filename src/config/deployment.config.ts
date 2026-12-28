type Environment = Record<string, string | undefined>;

/** Stops a production deployment on Vercel whose site settings are missing.
 * Without them the site would use its test values: `localhost` addresses and
 * no indexing. A failed build leaves the version online untouched. Previews
 * need no setting and stay out of search results. */
export function checkDeployment(env: Environment) {
  if (env.VERCEL_ENV !== 'production') return;
  const missing = ['SITE_URL', 'SITE_INDEXABLE'].filter((name) => !env[name]);
  if (missing.length)
    throw new Error(
      `Missing in Vercel > Environment Variables > Production: ${missing.join(', ')}. See README.md.`,
    );
  if (/^https?:\/\/(localhost|127\.|\[::1\])/.test(env.SITE_URL ?? ''))
    throw new Error('SITE_URL must be the public address of the site.');
}
