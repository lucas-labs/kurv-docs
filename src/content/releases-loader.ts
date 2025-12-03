import type { Loader } from 'astro/loaders';

export function releasesLoader(): Loader {
  const url = new URL('https://api.github.com/repos/lucas-labs/kurv/releases');
  return {
    name: 'releases-loader',
    load: async ({ store, logger, parseData, renderMarkdown, generateDigest }) => {
      logger.info(`Fetching releases from ${url.href}`);
      const res = await fetch(url.href);
      if (!res.ok) {
        throw new Error(`Failed to fetch releases: ${res.status} ${res.statusText}`);
      }
      const releases = await res.json();

      for (const release of releases) {
        const data = await parseData({
          id: release.id.toString(),
          data: {
            ...release,
            id: release.id.toString()
          }
        });
        const digest = generateDigest(data);

        logger.debug(`Got release: ${data.tag_name}`);

        // adjust heading levels so the highest becomes h3
        const adjustedBody = adjustHeadingLevels(data.body || '');

        store.set({
          id: data.id,
          data,
          digest,
          body: adjustedBody,
          rendered: await renderMarkdown(adjustedBody)
        });
      }
    }
  };
}

/** adjusts heading levels in markdown so the highest level becomes h3. */
function adjustHeadingLevels(markdown: string): string {
  if (!markdown) return markdown;

  // find the highest level
  const headingRegex = /^(#{1,6})\s+/gm;
  let highestLevel = 6;

  let match;
  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length;
    if (level < highestLevel) {
      highestLevel = level;
    }
  }

  if (highestLevel >= 3) {
    return markdown;
  }

  // ccalculate how much to shift (e.g., h1 -> h3 means shift by 2, h2 -> h3 means shift by 1)
  const shift = 3 - highestLevel;

  // replace all headings with shifted levels (cap at h6)
  return markdown.replace(/^(#{1,6})(\s+)/gm, (_, hashes: string, space: string) => {
    const currentLevel = hashes.length;
    const newLevel = Math.min(currentLevel + shift, 6);
    return '#'.repeat(newLevel) + space;
  });
}
