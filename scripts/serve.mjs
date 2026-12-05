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
  ".jpg": "image/jpeg",
  ".mp4": "video/mp4",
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
    if (path.extname(file) === ".mp4") {
      res.setHeader("Accept-Ranges","bytes");
      const range = req.headers.range;
      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range);
        let start = match?.[1] ? Number(match[1]) : 0;
        let end = match?.[2] ? Number(match[2]) : body.length-1;
        if (match && !match[1] && match[2]) { start = Math.max(0,body.length-Number(match[2])); end = body.length-1; }
        end = Math.min(end,body.length-1);
        if (!match || (!match[1] && !match[2]) || start > end || start >= body.length) {
          res.writeHead(416,{ "Content-Range":`bytes */${body.length}` }); res.end(); return;
        }
        res.writeHead(206,{ "Content-Range":`bytes ${start}-${end}/${body.length}`, "Content-Length":end-start+1 });
        res.end(req.method === "HEAD" ? undefined : body.subarray(start,end+1)); return;
      }
    }
    res.setHeader("Content-Length",body.length);
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});
const port = Number(process.env.PORT || 3100);
server.listen(port, "127.0.0.1", () =>
  console.log("Moryn production preview: http://127.0.0.1:" + port),
);
