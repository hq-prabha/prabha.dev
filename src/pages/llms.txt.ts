import type { APIRoute } from 'astro';
import { SITE } from '../consts';
import { formatShortDate, getPublishedPosts } from '../utils/posts';

export const GET: APIRoute = async (context) => {
  const siteUrl = (context.site?.toString() ?? SITE.url).replace(/\/$/, '');
  const posts = await getPublishedPosts();

  const lines: string[] = [
    `# ${SITE.author} (${SITE.title})`,
    '',
    `> ${SITE.role}. ${SITE.description}`,
    '',
    `- Website: ${siteUrl}/`,
    `- Email: ${SITE.email}`,
    ...SITE.socials
      .filter((s) => s.href.startsWith('http'))
      .map((s) => `- ${s.label}: ${s.href}`),
    `- RSS Feed: ${siteUrl}/rss.xml`,
    `- Full text corpus: ${siteUrl}/llms-full.txt`,
    '',
    '## Writing',
    '',
    ...posts.map((post) => {
      const url = `${siteUrl}/writing/${post.id}/`;
      const date = formatShortDate(post.data.pubDate);
      const tags = post.data.tags.length ? ` [tags: ${post.data.tags.join(', ')}]` : '';
      return `- [${post.data.title}](${url}): ${post.data.description} (${date})${tags}`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
