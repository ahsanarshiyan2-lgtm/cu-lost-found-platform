import { createServer } from "http";

import { createApp } from "./app";
import { env } from "./config/env";
import { connectDatabase } from "./db/connect";
import { initializeSocket } from "./lib/socket";

const bootstrap = async () => {
  await connectDatabase();

  const app = createApp();
  const server = createServer(app);
  initializeSocket(server);

  server.listen(env.port, () => {
    console.log(`CU Lost & Found API running on http://localhost:${env.port}`);
  });
};

bootstrap().catch((error) => {
  console.error("Failed to start API:", error);
  process.exit(1);
});
