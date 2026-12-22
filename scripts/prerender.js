// Writes every page to its own HTML file after `vite build`, so search engines, link previews
// and visitors get the full page before any JavaScript runs. Also writes sitemap.xml.
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const {render, pages, SITE_URL} = await import(pathToFileURL(path.join(root, "dist-ssr/entry-server.js")).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const font = fs.readdirSync(path.join(dist, "static")).find(f => f.startsWith("bricolage") && f.endsWith(".woff2"));

for (const [route, page] of Object.entries(pages)) {
  const missing = route === "/404", url = SITE_URL + route.replace(/^\/$/, "/");
  const head = [
    font && `<link rel="preload" href="/static/${font}" as="font" type="font/woff2" crossorigin>`,
    missing ? `<meta name="robots" content="noindex">` : `<link rel="canonical" href="${url}">`,
    !missing && `<meta property="og:url" content="${url}">`,
  ].filter(Boolean).map(t => "  " + t + "\n").join("");
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, `$1${esc(page.description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(page.title)}`)
    .replace("</head>", head + "</head>")
    .replace("<!--app-->", render(route));
  const file = route === "/" ? "index.html" : route.slice(1) + ".html";
  fs.writeFileSync(path.join(dist, file), html);
}

const urls = Object.keys(pages).filter(r => r !== "/404").map(r => `  <url><loc>${SITE_URL}${r}</loc></url>`);
fs.writeFileSync(path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
fs.rmSync(path.join(root, "dist-ssr"), {recursive: true, force: true});
console.log(`Prerendered ${Object.keys(pages).length} pages and sitemap.xml`);
