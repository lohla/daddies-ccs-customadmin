# Daddies Product Customization Tool Admin

## Installation
1. Clone repository.
2. Run `composer install`
3. Copy `.env.example` to `.env` and fill in DB access credentials.
4. Run `php artisan migrate` to update DB schema.
5. Run `php artisan key:generate`
6. Migrate quasi tools from Magento with: 
   `INSERT INTO laravel.quasi SELECT * FROM magento.daddies_customproduct_quasi`
7. Run `php artisan storage:link` to make link to storage in `public/` directory.
8. Set web server document root to `public/` directory.

Grid with quasi tools will be accessible by http://you.dmain/quasi/ URL.
