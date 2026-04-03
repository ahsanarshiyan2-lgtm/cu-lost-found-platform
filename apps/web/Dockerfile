FROM node:20-alpine AS base
WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/web ./apps/web

RUN npm install
RUN npm --workspace @cu-lf/web run build

EXPOSE 3000
CMD ["npm", "--workspace", "@cu-lf/web", "run", "start"]
