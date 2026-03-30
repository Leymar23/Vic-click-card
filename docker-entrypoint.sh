#!/bin/bash
set -e

echo "=== [entrypoint] Iniciando Vip Click Card ==="

# Cachear configuración, rutas y vistas para producción
php artisan config:cache
php artisan route:cache
php artisan view:cache

echo "=== [entrypoint] Arrancando Apache en puerto 80 ==="
exec apache2-foreground