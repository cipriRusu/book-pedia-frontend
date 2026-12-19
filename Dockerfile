FROM node:latest

WORKDIR /app

COPY package.json /app/package.json
COPY package-lock.json /app/package-lock.json

RUN npm ci

COPY . /app/

ENV VITE_API_ADDRESS="http://172.17.0.2"
ENV VITE_API_PORT=3001
ENV VITE_FRONTPAGE_ROUTE="frontpage"
ENV VITE_ARTICLE_ROUTE="article"
ENV VITE_TAGS_ROUTE="tags"

EXPOSE 5173

#Simple containerization for vite application. Will be properly exposed through reverse proxy in the future, created only for experimentation

CMD [ "npm", "run", "dev" ]