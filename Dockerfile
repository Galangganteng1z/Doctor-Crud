# ---------- Build Stage ----------
    FROM node:18-alpine AS build

    WORKDIR /app
    
    COPY package.json yarn.lock ./
    RUN yarn install --frozen-lockfile
    
    COPY . .

    # copy env file
    COPY .env.production .env

    RUN yarn build
    
    # ---------- Production Stage ----------
    FROM nginx:alpine
    
    # Remove default nginx static assets
    RUN rm -rf /usr/share/nginx/html/*
    
    # Copy build output to nginx html folder
    COPY --from=build /app/build /usr/share/nginx/html
    
    # Copy custom nginx config (optional, good for SPA routing)
    COPY nginx.conf /etc/nginx/conf.d/default.conf
    
    EXPOSE 80
    CMD ["nginx", "-g", "daemon off;"]
    