import { getCollection, type CollectionEntry } from 'astro:content';
export type Lang = 'fr' | 'en';
export const t = {
  fr: { home: '/', articles: 'Articles', about: 'À propos', switchLabel: 'English', switchHref: '/en/',
    title: 'Code, architecture et objets connectés', lead: 'Tutoriels et retours d’expérience de Benjamin Laffont, depuis 2010.',
    readLatest: 'Lire le dernier article', latest: 'Dernier article', archive: 'Tous les articles', topics: 'Thèmes',
    count: (n: number) => `${n} article${n > 1 ? 's' : ''}`, inEn: 'en anglais', inFr: 'en français',
    aboutTitle: 'Benjamin Laffont', aboutText: 'Auteur du livre « MVVM : maîtrisez vos développements .NET ». J’écris ici sur .NET, XAML, l’architecture logicielle et, plus récemment, la domotique.',
    rss: 'Flux RSS', back: 'Tous les articles', published: 'Publié le', onlyIn: 'Article disponible en anglais uniquement.',
    since: 'Sur alphablog.org depuis 2006.', catTitle: 'Thème', footer: 'Blog tech de Benjamin Laffont', locale: 'fr-FR', catBase: '/categorie/' },
  en: { home: '/en/', articles: 'Articles', about: 'About', switchLabel: 'Français', switchHref: '/',
    title: 'Code, architecture and connected things', lead: 'Tutorials and field notes by Benjamin Laffont, since 2010.',
    readLatest: 'Read the latest article', latest: 'Latest article', archive: 'All articles', topics: 'Topics',
    count: (n: number) => `${n} article${n > 1 ? 's' : ''}`, inEn: 'in English', inFr: 'in French',
    aboutTitle: 'Benjamin Laffont', aboutText: 'Author of the book “MVVM : maîtrisez vos développements .NET”. I write here about .NET, XAML, software architecture and, lately, home automation.',
    rss: 'RSS feed', back: 'All articles', published: 'Published on', onlyIn: 'This article is only available in French.',
    since: 'On alphablog.org since 2006.', catTitle: 'Topic', footer: 'Tech blog by Benjamin Laffont', locale: 'en-GB', catBase: '/en/category/' },
} as const;
export const slugify = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export async function allPosts() {
  return (await getCollection('posts')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export function categories(posts: CollectionEntry<'posts'>[]) {
  const m = new Map<string, number>();
  posts.forEach(p => p.data.categories.forEach(c => m.set(c, (m.get(c) ?? 0) + 1)));
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}
export const firstImage = (p: CollectionEntry<'posts'>) => p.body?.match(/!\[[^\]]*\]\((\/wp-content\/[^)\s]+)/)?.[1];
export const fmtDate = (d: Date, lang: Lang) => d.toLocaleDateString(t[lang].locale, { day: 'numeric', month: 'long', year: 'numeric' });
