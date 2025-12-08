FROM node:18-alpine

WORKDIR /app

RUN npm install -g http-server

COPY web/ /app/web/
COPY src/ /app/src/

COPY entrypoint.sh /app/entrypoint.sh
RUN chmod +x /app/entrypoint.sh

VOLUME ["/app/web/dot-tiles"]

EXPOSE 8080

ENTRYPOINT ["/app/entrypoint.sh"]
