# Stage 1: Build stage
FROM node:20-alpine AS build
WORKDIR /app

# Copy lock files and install dependencies
COPY package*.json ./
RUN npm install

# Copy source and build project
COPY . .
RUN npm run build

# Stage 2: Serve stage using Nginx
FROM nginx:stable-alpine

# Copy static assets from build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose HTTP port
EXPOSE 80

# Execute Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
