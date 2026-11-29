// Retire des articles les images et liens vers des médias absents de public/ (déjà en 404 sur l'ancien WordPress)
import fs from 'node:fs'; import path from 'node:path';
const [,, postsDir, publicDir] = process.argv; let removed = 0;
const exists = u => fs.existsSync(path.join(publicDir, decodeURI(u.split('?')[0])));
for (const f of fs.readdirSync(postsDir)) {
  const p = path.join(postsDir, f); let s = fs.readFileSync(p, 'utf8');
  s = s.replace(/\[(!\[[^\]]*\]\([^)]*\))\]\((\/wp-content\/[^)\s]+)[^)]*\)/g, (a, img, u) => exists(u) ? a : img);
  s = s.replace(/!\[[^\]]*\]\((\/wp-content\/[^)\s]+)[^)]*\)/g, (a, u) => exists(u) ? a : (removed++, ''));
  s = s.replace(/\[([^\]]*)\]\((\/wp-content\/[^)\s]+)[^)]*\)/g, (a, t, u) => exists(u) ? a : (removed++, t));
  s = s.replace(/\n{3,}/g, '\n\n'); fs.writeFileSync(p, s);
}
console.log(removed, 'références retirées');
