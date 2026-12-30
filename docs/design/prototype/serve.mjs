import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { networkInterfaces } from "node:os";

// Serve only the fictional prototype, never the repository or the source mockups.
const files = new Map([
  ["/", ["index.html", "text/html"]],
  ["/preview.css", ["preview.css", "text/css"]],
  ["/events.js", ["events.js", "text/javascript"]],
  ["/preview.js", ["preview.js", "text/javascript"]],
]);
const lan = process.argv.includes("--lan");
const port = lan ? 4174 : 4173;
createServer((request, response) => {
  const entry = files.get(request.url);
  if (!entry) return response.writeHead(404).end();
  const [file, type] = entry;
  response.writeHead(200, { "Content-Type": `${type}; charset=utf-8`, "Cache-Control": "no-store" });
  response.end(readFileSync(new URL(file, import.meta.url)));
}).listen(port, lan ? "0.0.0.0" : "127.0.0.1", () => {
  console.log(`Desktop: http://127.0.0.1:${port}/`);
  if (lan) {
    for (const info of Object.values(networkInterfaces()).flat()) {
      if (info.family === "IPv4" && !info.internal) console.log(`Network: http://${info.address}:${port}/`);
    }
  }
  console.log("Press Ctrl+C to stop.");
});
