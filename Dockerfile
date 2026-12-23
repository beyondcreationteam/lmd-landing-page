# Static site served by unprivileged nginx (listens on 8080, runs as uid 101)
FROM nginxinc/nginx-unprivileged:1.30-alpine

COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --chown=101:101 . /usr/share/nginx/html/
# deploy/ is only needed for the nginx config above; don't serve it.
# The web root is owned by root, so remove it as root and switch back.
USER root
RUN rm -rf /usr/share/nginx/html/deploy
USER 101

EXPOSE 8080
