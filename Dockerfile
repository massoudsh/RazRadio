FROM python:3.13-alpine AS build
WORKDIR /app
COPY index.html ./
COPY site/build_preview.py site/styles.css site/preview.js ./site/
COPY site/assets/ofl-vazirmatn.txt site/assets/vazirmatn.woff site/assets/vazirmatn-bold.woff ./site/assets/
COPY outputs/radio-raaz-logo.svg ./outputs/
RUN python -I site/build_preview.py

FROM nginxinc/nginx-unprivileged:stable-alpine
COPY --from=build /app/outputs/radio-raaz-site.html /usr/share/nginx/html/index.html
EXPOSE 8080
