FROM node:26-alpine
WORKDIR /usr/local/app
COPY index.js ./
EXPOSE 8080
CMD ["node", "index.js"]
