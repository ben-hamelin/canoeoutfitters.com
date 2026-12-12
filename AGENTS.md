# Repository guidance

## Project setup

- This is a Composer-managed Drupal 11 site. The web root is the repository root.
- The Composer PHP platform and DDEV PHP version are 8.3. Use the project’s DDEV configuration for local work.
- Read `.agents/skills/drupal-maintenance/SKILL.md` for dependency, configuration, and integration maintenance.

## Code and configuration

- Manage Drupal core and contributed modules with Composer. Do not edit generated `core/`, `modules/contrib/`, `profiles/contrib/`, or `themes/contrib/` code directly.
- Put site-specific PHP and front-end code in `modules/custom/canoe_misc` and `themes/custom/canoeoutfitters`.
- Drupal’s exported site configuration lives in `sites/default/config`. Review changes to credential-like fields and keep credentials out of tracked configuration.
- Never commit local settings, database dumps, uploaded files, or generated runtime files. Check `.gitignore` before staging.

## External integrations

- The route maps currently use Google Maps’ legacy KML layer behind a pinned API version. Check current Google Maps lifecycle guidance before changing that version; plan a supported KML/GeoJSON replacement rather than relying on the pin indefinitely.
- Changes to maps, email delivery, reCAPTCHA, analytics, or bundled theme libraries should be checked against the provider’s current documentation and exercised locally.

## Production changes

- Use DDEV for local development and verification. Do not change production or publish/deploy code unless the user explicitly asks.
- For an authorized production change, compare the live file with the local version first, make the smallest necessary change, clear Drupal caches when appropriate, and verify the live page or service afterward.
