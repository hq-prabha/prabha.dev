import type { APIRoute } from 'astro';
import { SITE } from '../consts';
import { formatShortDate, getPublishedPosts } from '../utils/posts';

export const GET: APIRoute = async (context) => {
  const siteUrl = (context.site?.toString() ?? SITE.url).replace(/\/$/, '');
  const posts = await getPublishedPosts();

  const sections: string[] = [
    `# ${SITE.author} (${SITE.title}) - Full Writing Archive`,
    '',
    `> ${SITE.role}. ${SITE.description}`,
    `> Index: ${siteUrl}/llms.txt`,
    '',
  ];

  for (const post of posts) {
    const url = `${siteUrl}/writing/${post.id}/`;
    const date = formatShortDate(post.data.pubDate);
    const updated = post.data.updatedDate ? ` | Updated: ${formatShortDate(post.data.updatedDate)}` : '';
    const tags = post.data.tags.length ? post.data.tags.join(', ') : 'none';
    const series = post.data.series
      ? ` | Series: ${post.data.series}${post.data.seriesOrder ? ` (Part ${post.data.seriesOrder})` : ''}`
      : '';

    sections.push(
      '---',
      '',
      `## ${post.data.title}`,
      '',
      `- URL: ${url}`,
      `- Published: ${date}${updated}${series}`,
      `- Tags: ${tags}`,
      `- Summary: ${post.data.description}`,
      '',
      (post.body ?? '').trim(),
      ''
    );
  }

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
