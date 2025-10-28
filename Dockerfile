# Dockerfile
FROM node:20-alpine

WORKDIR express-mongo-estudiantesApi

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 3033

CMD ["node", "app.js"]
