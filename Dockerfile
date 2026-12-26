FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY server.js ./
# Nur diese Dateien sind online erreichbar
COPY index.html impressum.html datenschutz.html style.css fonts.css script.js favicon.svg ./public/
COPY fonts ./public/fonts
COPY images ./public/images

EXPOSE 3000

CMD ["node", "server.js"]
