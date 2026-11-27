#сборка билда
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json .
RUN npm i
COPY . .
#собираем билд для итогового образа
RUN npm run build

#итоговый образ
FROM nginx:alpine
#копируем готовый билд в папку nginx
COPY --from=build /app/dist /usr/share/nginx/html
#меняем дефолтный конфиг nginx на свой
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80