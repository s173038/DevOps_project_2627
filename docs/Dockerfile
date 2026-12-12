# Stap 1: website bouwen
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG SITE_URL
RUN npm run build

# Stap 2: enkel de statische bestanden serveren
FROM nginx:1.31-alpine
COPY --from=build /app/build /usr/share/nginx/html
