FROM caddy:2-alpine
# The image lets Caddy open ports below 1024. This one uses 3000, and with that
# permission left on the file it would not start as a plain user without capabilities.
RUN apk add --no-cache --virtual .cap libcap && setcap -r /usr/bin/caddy && apk del .cap
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY public /srv
USER 1000:1000
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --start-interval=1s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:3000/healthz || exit 1
