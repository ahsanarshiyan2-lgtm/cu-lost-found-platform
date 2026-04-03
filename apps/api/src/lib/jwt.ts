import jwt from "jsonwebtoken";

import type { Role } from "@cu-lf/shared";

import { env } from "../config/env";

export interface AuthTokenPayload {
  sub: string;
  role: Role;
}

export const signAccessToken = (payload: AuthTokenPayload) =>
  jwt.sign(payload, env.jwtAccessSecret, {
    expiresIn: env.jwtAccessTtl
  });

export const signRefreshToken = (payload: AuthTokenPayload) =>
  jwt.sign(payload, env.jwtRefreshSecret, {
    expiresIn: env.jwtRefreshTtl
  });

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, env.jwtAccessSecret) as AuthTokenPayload;

export const verifyRefreshToken = (token: string) =>
  jwt.verify(token, env.jwtRefreshSecret) as AuthTokenPayload;
