import type { Server as HttpServer } from "http";

import { Server } from "socket.io";

import { env } from "../config/env";
import { verifyAccessToken } from "./jwt";

let io: Server | null = null;

export const initializeSocket = (server: HttpServer) => {
  io = new Server(server, {
    cors: {
      origin: env.clientOrigin === "*" ? ["*"] : [env.clientOrigin],
      credentials: true,
      methods: ["GET", "POST"]
    },
    transports: ["websocket", "polling"]
  });

  // Middleware: Authenticate socket connections via JWT
  io.use((socket, next) => {
    const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(" ")[1];

    if (!token) {
      return next(new Error("Authentication required"));
    }

    try {
      const payload = verifyAccessToken(token);
      (socket as any).userId = payload.sub;
      (socket as any).userRole = payload.role;
      next();
    } catch (err) {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const userId = (socket as any).userId;
    console.log(`User ${userId} connected via Socket.IO`);

    // Join user-specific room for notifications
    socket.on("join:user", () => {
      socket.join(`user:${userId}`);
      console.log(`User ${userId} joined user room`);
    });

    // Join conversation room (verify user is participant)
    socket.on("join:conversation", (conversationId: string) => {
      // TODO: Verify user is a participant in this conversation
      socket.join(`conversation:${conversationId}`);
      console.log(`User ${userId} joined conversation ${conversationId}`);
    });

    socket.on("disconnect", () => {
      console.log(`User ${userId} disconnected`);
    });
  });

  return io;
};

export const getIo = () => io;

