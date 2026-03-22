FROM node:22-alpine AS build
WORKDIR /app

RUN apk add --no-cache bash curl

RUN corepack enable && corepack prepare yarn@stable --activate

COPY . .

RUN rm -rf .env.*

RUN yarn 

RUN yarn build

FROM node:22-alpine
LABEL Project="k8s"
WORKDIR /app

RUN corepack enable && corepack prepare yarn@stable --activate

COPY --from=build /app/public ./public
COPY --from=build /app/.next ./.next
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json

CMD ["yarn", "start"]
