FROM node:20-alpine AS base
WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/api ./apps/api

RUN npm install
RUN npm --workspace @cu-lf/api run build

EXPOSE 4000
CMD ["npm", "--workspace", "@cu-lf/api", "run", "start"]
