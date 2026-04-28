FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
RUN npm run migration:generate
RUN npm run migration:run
CMD ["npm", "run", "start:prod"]