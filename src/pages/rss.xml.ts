import type { APIRoute } from 'astro';
import { loadPosts } from '../data/posts';
import { SITE } from '../data/site';

const XML_ESCAPES: readonly [RegExp, string][] = [
  [/&/g, '&amp;'],
  [/</g, '&lt;'],
  [/>/g, '&gt;'],
  [/"/g, '&quot;'],
  [/'/g, '&apos;'],
];

function escapeXml(value: string): string {
  let out = value;
  for (const [pattern, replacement] of XML_ESCAPES) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export const GET: APIRoute = async ({ site, url }) => {
  const siteUrl = site ?? new URL(url.origin);
  const { posts } = await loadPosts({ limit: 20 });

  const items = posts
    .filter((post) => post.publishedAt !== null)
    .map((post) => {
      const pubDate = post.publishedAt!.toUTCString();
      const postUrl = new URL(`/blog/${post.slug}`, siteUrl).href;
      return `    <item>
      <title>${escapeXml(post.title || 'Untitled')}</title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`;
    })
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.title)}</title>
    <description>${escapeXml(SITE.tagline)}</description>
    <link>${siteUrl.href}</link>
    <atom:link href="${new URL('/rss.xml', siteUrl).href}" rel="self" type="application/rss+xml"/>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
