import { createServer } from "node:http";
import handler from "./main.tsx";

const PORT = Number(process.env.PORT) || 3000;
const MAX_BODY = 1_000_000;

createServer(async (req, res) => {
  try {
    const chunks: Buffer[] = [];
    let size = 0;
    for await (const c of req) {
      size += c.length;
      if (size > MAX_BODY) {
        res.writeHead(413).end();
        return;
      }
      chunks.push(c);
    }
    const method = req.method || "GET";
    const r = await handler(
      new Request("http://localhost" + (req.url || "/"), {
        method,
        body: method === "GET" || method === "HEAD"
          ? undefined
          : Buffer.concat(chunks),
      }),
    );
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(Buffer.from(await r.arrayBuffer()));
  } catch (e) {
    console.error(e);
    if (!res.headersSent) res.writeHead(500);
    res.end();
  }
}).listen(PORT, "0.0.0.0", () => console.log("SandStrike on port " + PORT));
