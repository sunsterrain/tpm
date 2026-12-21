import { createServer } from "http-server";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535)
  throw Error("Invalid PORT");
if (!existsSync("source/out/index.html"))
  execFileSync("npm", ["run", "build"], { stdio: "inherit" });
const origin = `http://localhost:${port}`;
const app = createServer({
  root: "source/out",
  cache: -1,
  showDir: false,
  before: [
    (req, res, next) => {
      const host = req.headers.host?.split(":")[0];
      if (host === "localhost") return next();
      if (host === "127.0.0.1") {
        res.writeHead(307, { Location: origin + req.url });
        return res.end();
      }
      res.writeHead(400);
      res.end("Use " + origin);
    },
  ],
});
app.server.on("error", (err) => {
  console.error(
    err.code === "EADDRINUSE"
      ? `Port ${port} is busy. Stop the other server or set PORT.`
      : err,
  );
  process.exitCode = 1;
});
app.listen(port, "127.0.0.1", () => console.log(`TypingMind: ${origin}`));
