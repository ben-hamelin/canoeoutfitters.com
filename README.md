# Canoe Outfitters

Composer-managed Drupal 11 site with a custom theme and custom module.

## Local development

The repository includes a DDEV configuration for PHP 8.3 and uses the project root as the web root.

```sh
ddev start
ddev composer install
```

To load local content, obtain an authorized database export and import it with:

```sh
ddev import-db --src=/path/to/database.sql.gz
```

The local site is available at <https://canoeoutfitters.ddev.site>.

## Project code

- Custom Drupal module: `modules/custom/canoe_misc`
- Custom theme: `themes/custom/canoeoutfitters`
- Drupal configuration export: `sites/default/config`

Drupal core and contributed packages are installed from `composer.lock`; generated dependencies and uploaded files are not stored in this repository.

## Credentials and site data

Do not commit database dumps, uploaded files, local settings, or production credentials. Sensitive Mailgun, SMTP, and reCAPTCHA values are intentionally blank in the public configuration export and must be configured separately for each environment. The Maps API keys in browser templates are client-side keys; restrict them to the required sites and APIs.

## Map maintenance

Route maps currently use Google Maps’ legacy KML layer with a temporary API-version pin. Keep the pin until a tested replacement is deployed, and plan to move to a supported KML/GeoJSON rendering approach.
