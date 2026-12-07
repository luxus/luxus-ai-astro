import { getEmDashCollection, getTermsForEntries } from 'emdash';

export interface PostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: Date | null;
  tags: { slug: string; label: string }[];
}

export async function loadPosts(options?: { limit?: number; cursor?: string }) {
  try {
    const result = await getEmDashCollection('posts', {
      orderBy: { published_at: 'desc' },
      limit: options?.limit ?? 20,
      cursor: options?.cursor,
    });

    const ids = result.entries.map((entry) => entry.data.id);
    const termsByEntry =
      ids.length > 0 ? await getTermsForEntries('posts', ids, 'tag') : new Map();

    const posts: PostSummary[] = result.entries.map((entry) => ({
      id: entry.data.id,
      slug: entry.data.slug ?? entry.id,
      title: entry.data.title,
      excerpt: entry.data.excerpt ?? '',
      publishedAt: entry.data.publishedAt ?? null,
      tags: (termsByEntry.get(entry.data.id) ?? []).map((t: { slug: string; label: string }) => ({
        slug: t.slug,
        label: t.label,
      })),
    }));

    return {
      posts,
      nextCursor: result.nextCursor,
      cacheHint: result.cacheHint,
    };
  } catch {
    return {
      posts: [] as PostSummary[],
      nextCursor: undefined,
      cacheHint: undefined,
    };
  }
}
