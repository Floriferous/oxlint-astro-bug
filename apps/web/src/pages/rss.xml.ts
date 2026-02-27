import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { siteConfig } from '#config/site';

export const GET: APIRoute = async ({ site }) => {
  if (!site) {
    throw new TypeError('Missing `site` in Astro config. RSS requires an absolute site URL.');
  }

  const posts = await getCollection('blog', ({ data }) => (import.meta.env.PROD ? !data.draft : true));
  const sortedPosts = posts.toSorted(
    (firstPost, secondPost) => secondPost.data.pubDate.valueOf() - firstPost.data.pubDate.valueOf(),
  );

  const authors = await getCollection('authors');
  const authorEmailById = new Map(authors.map((author) => [author.id, author.data.email]));

  return rss({
    customData: '<language>en-us</language>',
    description:
      'Operational guidance for reliability, security, and delivery workflows in small and medium businesses.',
    items: sortedPosts.map((post) => ({
      author: authorEmailById.get(post.data.authorProfile.id),
      categories: post.data.tags,
      description: post.data.description,
      link: `/blog/${post.id}/`,
      pubDate: post.data.pubDate,
      title: post.data.title,
    })),
    site,
    title: `${siteConfig.name} Blog`,
  });
};
