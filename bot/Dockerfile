# Образ бота для постоянного сервера. Настройки и токен передаются
# переменными окружения при запуске контейнера, в образ они не попадают.
#
#   docker build -t max-miniapp-bot bot
#   docker run --rm -e MAX_BOT_TOKEN -e MAX_BOT_MODE=webhook \
#     -e MAX_WEBHOOK_DOMAIN -e MAX_WEBHOOK_SECRET -p 3000:3000 max-miniapp-bot

# Сборка.
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# Запуск: только собранный код, зависимости для работы и сертификат.
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist
COPY certs ./certs
USER node
CMD ["node", "dist/index.js"]
