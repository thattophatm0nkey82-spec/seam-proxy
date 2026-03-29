import express from "express";
import { createBareServer } from "@tomphttp/bare-server-node";
import { createServer } from "http";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import wisp from "wisp-server-node";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const bareServer = createBareServer("/bare/");
const PORT = process.env.PORT || 8080;

// Serve static files from /public
app.use(express.static(join(__dirname, "public")));

// Serve UV scripts from node_modules
app.use(
  "/uv/",
  express.static(
    join(__dirname, "node_modules/@titaniumnetwork-dev/ultraviolet/dist")
  )
);

// Serve bare-mux and transport scripts
app.use(
  "/baremux/",
  express.static(
    join(__dirname, "node_modules/@mercuryworkshop/bare-mux/dist")
  )
);
app.use(
  "/epoxy/",
  express.static(
    join(__dirname, "node_modules/@mercuryworkshop/epoxy-transport/dist")
  )
);

// Fallback to index.html for all routes (SPA style)
app.get("*", (req, res) => {
  res.sendFile(join(__dirname, "public", "index.html"));
});

const server = createServer();

server.on("request", (req, res) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeRequest(req, res);
  } else {
    app(req, res);
  }
});

server.on("upgrade", (req, socket, head) => {
  if (bareServer.shouldRoute(req)) {
    bareServer.routeUpgrade(req, socket, head);
  } else if (req.url.endsWith("/wisp/")) {
    wisp.routeRequest(req, socket, head);
  } else {
    socket.end();
  }
});

server.listen(PORT, () => {
  console.log(`Seam proxy running at http://localhost:${PORT}`);
});
