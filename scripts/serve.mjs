import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
const base = path.resolve("out");
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".woff2": "font/woff2",
  ".json": "application/json",
};
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    let file = path.resolve(base, "." + decodeURIComponent(url.pathname));
    if (file !== base && !file.startsWith(base + path.sep)) {
      res.writeHead(403);
      res.end();
      return;
    }
    let s;
    try {
      s = await stat(file);
    } catch {
      file = path.join(base, "404.html");
      res.statusCode = 404;
      s = await stat(file);
    }
    if (s.isDirectory()) file = path.join(file, "index.html");
    const body = await readFile(file);
    res.setHeader(
      "Content-Type",
      types[path.extname(file)] || "application/octet-stream",
    );
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});
const port = Number(process.env.PORT || 3100);
server.listen(port, "127.0.0.1", () =>
  console.log("Moryn production preview: http://127.0.0.1:" + port),
);
