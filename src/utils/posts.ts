import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatShortDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatLongDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function getSeriesPosts(currentPost: PostEntry, allPosts: PostEntry[]): PostEntry[] {
  const seriesName = currentPost.data.series;
  if (!seriesName) return [];
  return allPosts
    .filter((post) => post.data.series === seriesName)
    .sort((a, b) => {
      const orderA = a.data.seriesOrder ?? Number.MAX_SAFE_INTEGER;
      const orderB = b.data.seriesOrder ?? Number.MAX_SAFE_INTEGER;
      if (orderA !== orderB) return orderA - orderB;
      return a.data.pubDate.valueOf() - b.data.pubDate.valueOf();
    });
}

export function getRelatedPosts(
  currentPost: PostEntry,
  allPosts: PostEntry[],
  limit = 3
): PostEntry[] {
  const currentTags = new Set(currentPost.data.tags.map((t) => t.toLowerCase()));
  if (currentTags.size === 0) return [];

  const sameSeries = currentPost.data.series;

  return allPosts
    .filter((post) => {
      if (post.id === currentPost.id) return false;
      if (sameSeries && post.data.series === sameSeries) return false;
      return true;
    })
    .map((post) => {
      const overlap = post.data.tags.reduce(
        (count, tag) => count + (currentTags.has(tag.toLowerCase()) ? 1 : 0),
        0
      );
      return { post, overlap };
    })
    .filter(({ overlap }) => overlap > 0)
    .sort((a, b) => {
      if (b.overlap !== a.overlap) return b.overlap - a.overlap;
      return b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf();
    })
    .slice(0, limit)
    .map(({ post }) => post);
}
