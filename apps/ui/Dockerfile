FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY nx.json tsconfig.base.json jest.preset.js ./
COPY apps/ui ./apps/ui
COPY libs ./libs
RUN npm ci && npx nx build ui

FROM nginx:alpine
COPY --from=builder /app/dist/apps/ui /usr/share/nginx/html
COPY apps/ui/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]
