# ===========================
# Etapa 1: Build del frontend (Vite + React + TailwindCSS v4)
# ===========================
FROM node:23.4-alpine AS frontend-builder
WORKDIR /app

COPY package*.json ./
RUN npm ci --prefer-offline
COPY . .
RUN npm run build


# ===========================
# Etapa 2: PHP 8.3 + Apache
# ===========================
FROM php:8.3-apache

# ── Sistema ──────────────────────────────────────────────────────────────────
RUN apt-get update && apt-get install -y --no-install-recommends \
    unzip curl \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# ── Extensiones PHP ───────────────────────────────────────────────────────────
ADD --chmod=0755 \
    https://github.com/mlocati/docker-php-extension-installer/releases/latest/download/install-php-extensions \
    /usr/local/bin/
RUN install-php-extensions \
    mbstring xml dom fileinfo opcache zip curl gd

# ── Apache ────────────────────────────────────────────────────────────────────
RUN a2enmod rewrite

ENV APACHE_DOCUMENT_ROOT=/var/www/html/public
RUN sed -ri -e "s!/var/www/html!${APACHE_DOCUMENT_ROOT}!g" \
        /etc/apache2/sites-available/*.conf \
    && sed -ri -e "s!/var/www/!${APACHE_DOCUMENT_ROOT}!g" \
        /etc/apache2/apache2.conf \
        /etc/apache2/conf-available/*.conf

# ── App ───────────────────────────────────────────────────────────────────────
WORKDIR /var/www/html

# Copiar código fuente
COPY --chown=www-data:www-data . .

# Assets compilados desde la etapa frontend
COPY --from=frontend-builder /app/public/build public/build

# ── Composer ──────────────────────────────────────────────────────────────────
RUN curl -sS https://getcomposer.org/installer \
    | php -- --install-dir=/usr/local/bin --filename=composer \
    && composer install --no-dev --no-interaction --prefer-dist --optimize-autoloader

# ── Permisos ──────────────────────────────────────────────────────────────────
RUN chown -R www-data:www-data bootstrap/cache storage \
    && chmod -R 775 bootstrap/cache storage

# Symlink storage público
RUN php artisan storage:link || true

# ── Puerto ────────────────────────────────────────────────────────────────────
EXPOSE 80

# ── Volumen para logs y caché de vistas ──────────────────────────────────────
VOLUME ["/var/www/html/storage", "/var/www/html/bootstrap/cache"]

# ── Entrypoint ────────────────────────────────────────────────────────────────
COPY docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]