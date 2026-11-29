import rss from '@astrojs/rss';
import { allPosts } from '../i18n';
export async function GET(context) {
  const posts = await allPosts();
  return rss({ title: 'Blog Tech, Benjamin Laffont', description: 'Code, architecture et objets connectés', site: context.site,
    items: posts.map(p => ({ title: p.data.title, pubDate: p.data.date, description: p.data.description, link: `/${p.id}/` })) });
}
