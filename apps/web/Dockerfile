FROM node:24-bookworm-slim AS development

WORKDIR /app

COPY . .

RUN npm ci

EXPOSE 15178

CMD ["npm", "run", "dev", "-w", "@direito-ai/web", "--", "--host", "0.0.0.0"]

FROM development AS builder

ARG VITE_API_URL=http://localhost:13090
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build -w @direito-ai/web

FROM nginx:1.27-alpine AS production

COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/apps/web/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
