FROM php:8.2-apache

WORKDIR /var/www/html

RUN a2enmod rewrite \
    && sed -i 's/Listen 80/Listen 10000/' /etc/apache2/ports.conf \
    && sed -i 's/:80>/:10000>/' /etc/apache2/sites-available/000-default.conf

COPY . /var/www/html/

RUN chown -R www-data:www-data /var/www/html

ENV PORT=10000
EXPOSE 10000

CMD ["apache2-foreground"]
