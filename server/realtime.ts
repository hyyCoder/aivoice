import { WebSocketServer } from "ws";

const port = Number(process.env.WS_PORT ?? 8787);
const wss = new WebSocketServer({ port });

type ClientMessage = {
  jobId?: string;
};

wss.on("connection", (socket) => {
  socket.send(JSON.stringify({ type: "connected", message: "Soniq realtime channel ready" }));

  socket.on("message", (raw) => {
    let message: ClientMessage = {};
    try {
      message = JSON.parse(raw.toString()) as ClientMessage;
    } catch {
      socket.send(JSON.stringify({ type: "error", message: "Invalid JSON" }));
      return;
    }

    let progress = 0;
    const timer = setInterval(() => {
      progress = Math.min(100, progress + 12);
      socket.send(JSON.stringify({
        type: "job.progress",
        jobId: message.jobId ?? "demo",
        progress,
        stage: progress < 30 ? "extracting" : progress < 70 ? "enhancing" : progress < 95 ? "exporting" : "completed"
      }));
      if (progress >= 100) clearInterval(timer);
    }, 900);

    socket.on("close", () => clearInterval(timer));
  });
});

console.log(`Soniq websocket server listening on ws://localhost:${port}`);
