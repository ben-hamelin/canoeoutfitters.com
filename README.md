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

## Dependency updates and checks

`composer.lock` records exact Drupal core and contributed releases. The snapshot in [docs/dependency-baseline.md](docs/dependency-baseline.md) lists the current locked versions and how to refresh it. Use `.agents/skills/production-updates/SKILL.md` for the production comparison, deployment, and GitHub branch/PR workflow. Production can have a newer lockfile than `main`; reconcile it before updating a package.

Local checks:

```sh
ddev composer install
ddev composer validate
ddev exec vendor/bin/phpunit -c phpunit.xml.dist
ddev drush status
ddev npm ci
ddev npx playwright install --with-deps chromium
ddev npm run test:e2e
```

Playwright tests use the local DDEV URL by default. Set `PLAYWRIGHT_BASE_URL` for another local test site. GitHub Actions installs a fresh Drupal site, then runs PHPUnit and a Chromium smoke test on PRs and pushes to `main`. The CI site has no production content or credentials.

## Project code

- Custom Drupal module: `modules/custom/canoe_misc`
- Custom theme: `themes/custom/canoeoutfitters`
- Drupal configuration export: `sites/default/config`

Drupal core and contributed packages are installed from `composer.lock`; generated dependencies and uploaded files are not stored in this repository.

## Credentials and site data

Do not commit database dumps, uploaded files, local settings, or production credentials. Sensitive Mailgun, SMTP, and reCAPTCHA values are intentionally blank in the public configuration export and must be configured separately for each environment. The Maps API keys in browser templates are client-side keys; restrict them to the required sites and APIs.

## Map maintenance

Route maps currently use Google Maps’ legacy KML layer with a temporary API-version pin. Keep the pin until a tested replacement is deployed, and plan to move to a supported KML/GeoJSON rendering approach.
