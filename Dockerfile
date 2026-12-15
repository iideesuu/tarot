# Keep local builds and the Chromium checks on the same Node 24 Alpine image.
FROM node:24-alpine@sha256:0b019592717d952c939500c73f855a8441f7b6d0b9ad4b4cdcaf086c7de477c4 AS base
WORKDIR /app
ENV ASTRO_TELEMETRY_DISABLED=1

FROM base AS deps
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --no-audit --no-fund

FROM deps AS source
COPY astro.config.mjs tsconfig.json ./
COPY public ./public
COPY src ./src
COPY tests ./tests
COPY scripts ./scripts

FROM source AS dev
EXPOSE 4321
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

FROM source AS build
RUN npm run check && npm test && npm run build && npm run verify:dist

FROM base AS chromium
RUN apk add --no-cache chromium font-noto-cjk font-noto-symbols
ENV CHROMIUM_PATH=/usr/bin/chromium
COPY docker/server.mjs /server.mjs

FROM chromium AS browser
COPY --from=deps /app/node_modules/playwright-core ./node_modules/playwright-core
COPY --from=build /app/dist /site
COPY tests/browser.mjs ./tests/browser.mjs
CMD ["node", "tests/browser.mjs"]

FROM base AS release
RUN apk add --no-cache git git-subtree openssh-client
WORKDIR /repo
CMD ["git", "status", "--short", "--branch"]

FROM base AS runtime
COPY --from=build /app/dist /site
COPY docker/server.mjs /server.mjs
USER node
ENV PORT=8080
EXPOSE 8080
HEALTHCHECK --interval=5s --timeout=3s --retries=5 --start-period=3s \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
CMD ["node", "/server.mjs"]
