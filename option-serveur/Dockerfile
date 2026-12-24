# Serveur du Référentiel IEPP — image légère, sans dépendances
FROM node:20-alpine
ENV NODE_ENV=production DATA_DIR=/data PORT=3000 TRUST_PROXY=1
WORKDIR /app
COPY server ./server
COPY www ./www
COPY package.json ./
RUN mkdir -p /data && chown -R node:node /data /app
USER node
VOLUME /data
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "server/server.js"]
