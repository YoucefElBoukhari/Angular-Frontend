FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/db.json ./db.json
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json

EXPOSE 4000 3000

# Install a simple process manager to run both processes
RUN npm install -g concurrently

CMD ["concurrently", "node dist/angular2/server/server.mjs", "npx json-server --watch db.json --port 3000 --host 0.0.0.0"]
