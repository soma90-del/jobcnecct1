FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN mkdir -p uploads/cvs uploads/logos
EXPOSE 5000
CMD ["node", "server.js"]
