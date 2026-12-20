---
name: canoeoutfitters-production-updates
description: Runs repeatable Composer and Drupal production updates for Canoe Outfitters, including live lockfile comparison, DDEV testing, rsync deployment, and GitHub PR merge. Use for dependency upgrades, security fixes, and production file changes.
---

# Production updates

## Baseline

Read `AGENTS.md`, `.agents/skills/drupal-maintenance/SKILL.md`, and `docs/dependency-baseline.md`. The lockfile is authoritative for installed versions. Refresh the baseline when dependencies change. Production SSH is `canoeout@162.241.217.225` on port 22; root is `~/public_html` (`/home1/canoeout/public_html`). Do not store credentials.

## Dependency workflow

1. `git fetch origin` and branch from current `main` (for example `git switch -c maintenance/installers-2-4`). Check `git status` and `.gitignore`.
2. Fetch live `composer.json` and `composer.lock` to a temporary directory with read-only rsync. Compare both with the branch. Live can be ahead of GitHub. Reconcile live-only package updates before generating a new lockfile; do not downgrade them accidentally.
3. Make a scoped Composer change in DDEV. For a lockfile based on live, copy the fetched lockfile locally, edit `composer.json`, then run `ddev composer update PACKAGE --no-install --no-scripts --no-interaction`. Review the package diff against the fetched lockfile and run `ddev composer install` for local verification. Restore unrelated scaffold changes.
4. Update `docs/dependency-baseline.md` from the resulting lockfile. Run `ddev composer validate`, `ddev drush status`, `ddev exec vendor/bin/phpunit -c phpunit.xml.dist`, and the browser smoke tests described in `README.md`. For Drupal code or configuration changes, run `ddev drush updb`, `ddev drush cr`, and feature checks as appropriate. Review Composer audit findings separately; do not silence advisories globally.
5. Commit only reviewed source, lockfile, docs, and tests. Push the topic branch, open a PR against `main`, check Actions and review the diff, then merge to `main`. Fetch the merge and ensure the local branch is in sync. A PR merge is not a production deploy.

## Production transfer

After the user authorizes production changes, compare live files again immediately before transfer. Keep a local backup of the live files. Use `rsync -avnc -e 'ssh -p 22' FILES canoeout@162.241.217.225:public_html/` for the preview, then remove `n` to send. Transfer `composer.lock` and `composer.json` together. Verify remote and local `sha256sum` values. If authorized to install dependencies on production, run `composer install` there, then required Drupal database updates/cache rebuilds. Check the affected page and HTTP status. Report exactly which steps ran.

Do not rsync generated `core/`, `modules/contrib/`, vendor files, settings, uploads, or database dumps as part of a Composer manifest update. Use a deployment method appropriate to each separately authorized change.
