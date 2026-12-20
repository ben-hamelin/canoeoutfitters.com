# Dependency baseline

Snapshot of the live production `composer.lock` on 2026-12-20, after the production update to Drupal 11.5.1. Production `drush status` reported Drupal 11.5.1, successful bootstrap, and a connected database. These are **locked** package versions; `composer.lock` remains authoritative. After an update, regenerate this list with:

```sh
jq -r '.packages[] | select(.name | startswith("drupal/")) | "- `\(.name)` \(.version)"' composer.lock
```

## Drupal core and contributed packages

- `drupal/core` 11.5.1
- `drupal/core-composer-scaffold` 11.5.1
- `drupal/core-project-message` 11.5.1
- `drupal/core-recommended` 11.5.1
- `drupal/admin_toolbar` 3.8.0
- `drupal/allowed_formats` 3.0.2
- `drupal/captcha` 2.0.12
- `drupal/config_ignore` 3.4.0
- `drupal/ctools` 4.1.2
- `drupal/draggableviews` 2.1.5
- `drupal/field_group` 4.1.0
- `drupal/mailgun` 2.1.0
- `drupal/mailsystem` 4.6.0
- `drupal/menu_position` 1.10.0
- `drupal/metatag` 2.2.8
- `drupal/mysql57` 1.0.0
- `drupal/pathauto` 1.16.0
- `drupal/rabbit_hole` 1.3.0
- `drupal/recaptcha` 3.6.0
- `drupal/redirect` 1.14.0
- `drupal/sitemap` 2.6.0
- `drupal/smtp` 1.6.0
- `drupal/token` 1.18.0
- `drupal/twig_tweak` 3.4.2
- `drupal/upgrade_status` 4.3.11
- `drupal/viewsreference` 2.0.0-beta18
- `drupal/webform` 6.3.2

The Composer installer plugin is locked at `composer/installers` 2.4.0. Review `composer audit` and provider release notes for each update; a version bump alone does not establish compatibility with the custom theme or production data.
