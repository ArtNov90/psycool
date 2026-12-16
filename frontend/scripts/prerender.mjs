// Pré-rendu des pages publiques au moment du build.
// Pour chaque page, on génère un vrai fichier HTML avec son contenu, son titre,
// sa description et ses balises de partage, lisibles par Google, WhatsApp, Facebook...
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const serverEntry = path.join(root, "dist-server", "entry-server.js");

const routes = [
  "/",
  "/consultations",
  "/consultations/therapie-individuelle",
  "/consultations/therapie-couple",
  "/teleconsultation",
  "/conferences",
  "/english-therapy",
  "/contact",
];

const englishRoutes = new Set(["/english-therapy"]);

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

// Copie intacte du modèle : sert de page de secours (admin, adresses inconnues)
fs.writeFileSync(path.join(distDir, "app.html"), template);

const { render } = await import(pathToFileURL(serverEntry).href);

// Balises <title>, <meta> et <link rel="canonical"> produites par le composant Seo
const headTagPattern =
  /<title>[\s\S]*?<\/title>|<meta\s[^>]*?\/?>|<link\s[^>]*rel="canonical"[^>]*?\/?>/g;

for (const route of routes) {
  const rendered = render(route);
  const headTags = rendered.match(headTagPattern) ?? [];
  const body = rendered.replace(headTagPattern, "");

  const hasTag = (needle) => headTags.some((tag) => tag.includes(needle));

  let html = template;

  // Les balises de la page remplacent les valeurs par défaut du modèle
  if (hasTag("<title>")) {
    html = html.replace(/<title>[\s\S]*?<\/title>/, "");
  }
  if (hasTag('name="description"')) {
    html = html.replace(/<meta\s+name="description"[\s\S]*?\/>/, "");
  }
  // Toute balise de partage fournie par la page remplace celle du modèle
  html = html.replace(/<meta\s+(property|name)="((?:og|twitter):[^"]+)"[^>]*\/>\s*/g, (tag, attr, key) =>
    hasTag(`${attr}="${key}"`) ? "" : tag,
  );

  html = html.replace("</head>", `    ${headTags.join("\n    ")}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

  if (englishRoutes.has(route)) {
    html = html.replace('<html lang="fr">', '<html lang="en">');
  }

  const outFile =
    route === "/" ? path.join(distDir, "index.html") : path.join(distDir, route, "index.html");
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
  console.log(`pré-rendu : ${route}`);
}
