import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve("out");
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 3000);

if (!existsSync(root)) {
  throw new Error("Static export not found. Run `npm run build` first.");
}

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

function resolveRequestPath(pathname) {
  const decoded = decodeURIComponent(pathname).replace(/^\/+/, "");
  const candidate = normalize(join(root, decoded));
  if (!candidate.startsWith(root)) return null;

  if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  const directoryIndex = join(candidate, "index.html");
  if (existsSync(directoryIndex)) return directoryIndex;
  const htmlFile = `${candidate}.html`;
  if (existsSync(htmlFile)) return htmlFile;
  return join(root, "404.html");
}

createServer((request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host}`);
  const filePath = resolveRequestPath(url.pathname);
  if (!filePath) {
    response.writeHead(400).end("Bad request");
    return;
  }

  const isNotFound = filePath.endsWith("404.html") && url.pathname !== "/404.html";
  response.writeHead(isNotFound ? 404 : 200, {
    "Content-Type": contentTypes[extname(filePath)] || "application/octet-stream",
  });
  createReadStream(filePath).pipe(response);
}).listen(port, host, () => {
  console.log(`Static preview: http://${host}:${port}`);
});
