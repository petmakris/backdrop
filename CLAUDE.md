# Backdrop

## Publishing a version

Backdrop is published to npmjs.org as `@petmakris/backdrop` by npm's trusted publishing, from `.github/workflows/publish.yml`: no npm token and no security key.

1. Raise `version` in `package.json`, run `npm test` (it builds `dist/` too), and commit `package.json` with `dist/`.
2. Tag the commit `v<version>` and push both: `git push origin main v<version>`.
3. The workflow checks the tag matches `package.json`, tests, and publishes. Watch it with `gh run watch -R petmakris/backdrop`.
4. Check: `npm view @petmakris/backdrop version --registry https://registry.npmjs.org --prefer-online`, then jsDelivr (`https://cdn.jsdelivr.net/npm/@petmakris/backdrop@<version>/dist/backdrop.min.css`; a 404 it kept clears with `https://purge.jsdelivr.net/npm/@petmakris/backdrop@<version>/dist/backdrop.min.css`).

The Mac's global `~/.npmrc` points at Evooq's registry: name `--registry https://registry.npmjs.org` on every npm read about this package. Never publish from the Mac by hand: it asks for the owner's security key.
