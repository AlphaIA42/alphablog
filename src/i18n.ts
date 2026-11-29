import { getCollection, type CollectionEntry } from 'astro:content';
export type Lang = 'fr' | 'en';
export const t = {
  fr: { home: '/', articles: 'Articles', about: 'À propos', switchLabel: 'English', switchHref: '/en/',
    title: 'Code, architecture et objets connectés', lead: 'Tutoriels et retours d’expérience de Benjamin Laffont, depuis 2010.',
    readLatest: 'Lire le dernier article', latest: 'Dernier article', archive: 'Tous les articles', topics: 'Thèmes',
    count: (n: number) => `${n} article${n > 1 ? 's' : ''}`, inEn: 'en anglais', inFr: 'en français',
    aboutTitle: 'Benjamin Laffont', aboutText: 'Auteur du livre « MVVM : maîtrisez vos développements .NET ». J’écris ici sur .NET, XAML, l’architecture logicielle et, plus récemment, la domotique.',
    rss: 'Flux RSS', back: 'Tous les articles', published: 'Publié le', onlyIn: 'Article disponible en anglais uniquement.', translated: 'Traduit de l’anglais.', readOriginal: 'Lire la version originale',
    since: 'Sur alphablog.org depuis 2006.', catTitle: 'Thème', footer: 'Blog tech de Benjamin Laffont', locale: 'fr-FR', catBase: '/categorie/' },
  en: { home: '/en/', articles: 'Articles', about: 'About', switchLabel: 'Français', switchHref: '/',
    title: 'Code, architecture and connected things', lead: 'Tutorials and field notes by Benjamin Laffont, since 2010.',
    readLatest: 'Read the latest article', latest: 'Latest article', archive: 'All articles', topics: 'Topics',
    count: (n: number) => `${n} article${n > 1 ? 's' : ''}`, inEn: 'in English', inFr: 'in French',
    aboutTitle: 'Benjamin Laffont', aboutText: 'Author of the book “MVVM : maîtrisez vos développements .NET”. I write here about .NET, XAML, software architecture and, lately, home automation.',
    rss: 'RSS feed', back: 'All articles', published: 'Published on', onlyIn: 'This article is only available in French.', translated: 'Translated from French.', readOriginal: 'Read the original',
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
export const firstImage = (p: { body?: string }) => p.body?.match(/!\[[^\]]*\]\((\/wp-content\/[^)\s]+)/)?.[1];
export const fmtDate = (d: Date, lang: Lang) => d.toLocaleDateString(t[lang].locale, { day: 'numeric', month: 'long', year: 'numeric' });

// Versions d'un article : l'original sur /<slug>/, la traduction sur /<langue>/<slug>/
export type Entry = CollectionEntry<'posts'> | CollectionEntry<'translations'>;
export type Version = { lang: Lang; title: string; description: string; url: string; entry: Entry; original: boolean };
export type Article = { slug: string; date: Date; cover?: string; categories: string[]; lang: Lang; versions: Partial<Record<Lang, Version>> };
export async function articles(): Promise<Article[]> {
  const tr = await getCollection('translations');
  return (await allPosts()).map(p => {
    const versions: Article['versions'] = { [p.data.lang]: { lang: p.data.lang, title: p.data.title, description: p.data.description, url: `/${p.id}/`, entry: p, original: true } };
    for (const tl of ['fr', 'en'] as Lang[]) {
      const e = tr.find(x => x.id === `${tl}/${p.id}`);
      if (e && tl !== p.data.lang) versions[tl] = { lang: tl, title: e.data.title, description: e.data.description, url: `/${tl}/${p.id}/`, entry: e, original: false };
    }
    return { slug: p.id, date: p.data.date, cover: p.data.cover, categories: p.data.categories, lang: p.data.lang, versions };
  });
}
export const pick = (a: Article, lang: Lang) => a.versions[lang] ?? a.versions[a.lang]!;

// Noms des thèmes (catégories WordPress) par langue ; l'adresse suit le nom traduit
const catNames: Record<string, { fr: string; en: string }> = {
  'C# Tutorials': { fr: 'Tutoriels C#', en: 'C# tutorials' },
  'Technical tutorials': { fr: 'Tutoriels techniques', en: 'Technical tutorials' },
  'Publications': { fr: 'Publications', en: 'Publications' },
  'General advises': { fr: 'Conseils', en: 'General advice' },
  'Windows Phone 7': { fr: 'Windows Phone 7', en: 'Windows Phone 7' },
  'News': { fr: 'Actualités', en: 'News' },
  'Humour': { fr: 'Humour', en: 'Humour' },
};
export const catName = (c: string, lang: Lang) => catNames[c]?.[lang] ?? c;
export const catUrl = (c: string, lang: Lang) => `${t[lang].catBase}${slugify(catName(c, lang))}/`;
