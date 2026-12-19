FROM nginx:latest

COPY default.conf /etc/nginx/conf.d/default.conf

WORKDIR /app

COPY ./dist /app/

EXPOSE 80