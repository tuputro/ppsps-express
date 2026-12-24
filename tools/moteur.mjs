/* Charge le moteur de document dans Node (pour préparer les pages et les images à la construction du site). */
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), lire = f => fs.readFileSync(path.join(R, f), 'utf8');
export function moteur() {
  const window = { K: {
    date: d => { if (!d) return ''; const x = new Date(/^\d{4}-\d\d-\d\d$/.test(d) ? d + 'T12:00' : d); return isNaN(x) ? '' : x.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); },
    today: () => new Date().toISOString().slice(0, 10)
  } };
  const ctx = vm.createContext({ window, console, TextEncoder, Intl });
  for (const f of ['kit/pdf.js', 'assets/data-risques.js', 'assets/data-metiers.js', 'assets/doc.js']) vm.runInContext(lire(f), ctx, { filename: f });
  return window;
}
