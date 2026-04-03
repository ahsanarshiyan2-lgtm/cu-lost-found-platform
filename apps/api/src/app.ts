import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";

import { env } from "./config/env";
import { errorHandler, notFoundHandler } from "./middleware/error-handler";
import { generalLimiter } from "./middleware/rate-limit";
import { specs } from "./lib/swagger";
import { apiRouter } from "./routes";

export const createApp = () => {
  const app = express();

  // CORS configuration - only allow specific origins
  const allowedOrigins = env.clientOrigin === "*" ? ["*"] : [env.clientOrigin];
  app.use(
    cors({
      origin: allowedOrigins,
      credentials: true,
      methods: ["GET", "POST", "PATCH", "DELETE", "PUT"],
      allowedHeaders: ["Content-Type", "Authorization"]
    })
  );

  app.use(helmet());
  app.use(express.json({ limit: "4mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan("dev"));

  // Apply general rate limiting
  app.use(generalLimiter);

  // API Documentation
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(specs, { swaggerOptions: { persistAuthorization: true } }));

  app.get("/health", (_request, response) => {
    response.json({
      success: true,
      service: "cu-lost-found-api",
      timestamp: new Date().toISOString(),
      docs: "http://localhost:4000/api/docs"
    });
  });

  app.use("/api", apiRouter);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
