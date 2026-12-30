import type { APIRoute } from 'astro';
import { render } from 'astro:content';
import { formatShortDate, getPublishedPosts, getReadingTime } from '../utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();

  const items = await Promise.all(
    posts.map(async (post) => {
      const { headings } = await render(post);
      return {
        slug: post.id,
        url: `/writing/${post.id}/`,
        title: post.data.title,
        description: post.data.description,
        date: formatShortDate(post.data.pubDate),
        tags: post.data.tags,
        series: post.data.series ?? null,
        readingTime: getReadingTime(post.body),
        headings: headings
          .filter((h) => h.depth >= 2 && h.depth <= 3)
          .map((h) => ({ slug: h.slug, text: h.text })),
      };
    })
  );

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
