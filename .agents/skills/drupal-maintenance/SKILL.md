---
name: canoeoutfitters-drupal-maintenance
description: Maintains this Composer-managed Drupal 11 site, including Drupal core and contributed dependencies, exported configuration, DDEV workflows, and third-party integrations. Use when planning upgrades, reviewing security advisories, handling deprecations, or validating maintenance changes.
---

# Canoe Outfitters Drupal Maintenance

## Workflow

1. Read the repository’s `AGENTS.md` and inspect `composer.json`, `composer.lock`, and `.ddev/config.yaml` before changing dependencies or runtime configuration.
2. Use DDEV for local Drupal commands. Confirm the project boots and the affected feature works before proposing a production change.
3. Manage core and contributed modules through Composer. Make scoped dependency changes and review both Composer files and custom-code compatibility.
4. Treat exported Drupal configuration as shareable only after checking for credentials, personal data, or environment-specific values. Never stage database dumps, uploads, local settings, or private credentials.
5. Check current provider documentation for Google Maps, reCAPTCHA, analytics, and Mailgun/SMTP integrations before changing API versions, credentials, or deprecated features.
6. The route map uses a legacy KML layer. Keep any temporary compatibility pin intact until a tested replacement is ready; prefer converting KML to GeoJSON and rendering it with a supported Maps data layer or parser.
7. Deploy only when the user explicitly authorizes production changes. Compare production files first, deploy the smallest change, clear caches as needed, and verify the affected production page.
8. For production dependency updates, follow `.agents/skills/production-updates/SKILL.md`; reconcile the production lockfile with the repository before changing package versions. Refresh `docs/dependency-baseline.md` after every Composer change.

## Local commands

- Start the environment: `ddev start`
- Install Composer dependencies: `ddev composer install`
- Check Drupal bootstrap: `ddev drush status`
- Rebuild Drupal caches after Twig or configuration changes: `ddev drush cr`
- Import a local database dump: `ddev import-db --src=<dump-file>`
