# Étape de build
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY vite.config.js ./
COPY eslint.config.jsx ./

# Installation de toutes les dépendances
RUN npm install

COPY . .

RUN npm run build

# Nettoyage des devDependencies après le build
RUN npm prune --production

# Étape d'exécution
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY --from=builder /app/node_modules ./node_modules
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]