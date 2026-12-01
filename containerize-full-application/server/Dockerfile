FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --include=dev

COPY server.js user.js ./

EXPOSE 5000

CMD ["npm", "start"]