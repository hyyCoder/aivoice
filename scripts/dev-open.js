const { spawn } = require("node:child_process");
const net = require("node:net");
const os = require("node:os");

const startPort = Number(process.env.PORT || 3000);

function isFree(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once("error", () => resolve(false));
    server.once("listening", () => server.close(() => resolve(true)));
    server.listen(port, "127.0.0.1");
  });
}

async function findPort() {
  for (let port = startPort; port < startPort + 40; port += 1) {
    if (await isFree(port)) return port;
  }
  throw new Error("No available localhost port found.");
}

function openBrowser(url) {
  const platform = os.platform();
  const command = platform === "win32" ? "cmd" : platform === "darwin" ? "open" : "xdg-open";
  const args = platform === "win32" ? ["/c", "start", "", url] : [url];
  spawn(command, args, { detached: true, stdio: "ignore" }).unref();
}

(async () => {
  const port = await findPort();
  const url = `http://localhost:${port}`;
  console.log(`\nSoniq AI local preview: ${url}`);
  console.log("Open in Browser button is also available inside the upload studio.\n");
  const child = spawn("npx", ["next", "dev", "--turbopack", "-p", String(port)], {
    stdio: "inherit",
    shell: true,
    env: { ...process.env, PORT: String(port), NEXT_PUBLIC_APP_URL: url }
  });
  setTimeout(() => openBrowser(url), 1800);
  child.on("exit", (code) => process.exit(code ?? 0));
})();
