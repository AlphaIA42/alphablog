# AlphaBlog

Blog tech de Benjamin Laffont (alphablog.org), site statique Astro qui remplace l'ancien WordPress.

- Articles : `src/content/posts/<slug>.md` (frontmatter : title, date, lang fr|en, description, categories, tags). L'adresse reste `/<slug>/` comme sur WordPress.
- Interface bilingue : FR sur `/`, EN sur `/en/`.
- Médias repris de WordPress : `public/wp-content/uploads/` (mêmes chemins qu'avant).
- Migration : `scripts/migrate-wp.mjs` (export wp-json → Markdown) puis `scripts/clean-missing-media.mjs`.
- Images à la une : champ `cover` du frontmatter (featured_media de WordPress, 12 articles sur 26 ; les autres pointaient vers des médias supprimés).
- `npm run dev` pour écrire, `npm run build` pour générer `dist/`. Déploiement : Dockerfile (build Node puis nginx, `/health`) sur Coolify.
