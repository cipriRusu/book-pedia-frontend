FROM nginx:latest

WORKDIR /app

COPY ./dist /app/

EXPOSE 80