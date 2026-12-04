# VinylMatrix Card roadmap

## Local library-tabs beta

- Verify the four tabs, global provider search and artist/album browsing in Gianluca’s Home Assistant, including actual playback, non-admin users and grouped destinations.
- Run Chromium/WebKit and remote CI on this update before publishing a new beta; publication requires a separate request.
- Align package/module prerelease version and release notes when publishing; do not modify stable main or Latest.

## Follow-up validation — 1.1.1

- Confirm the four updated playlist layouts in a live dashboard after updating. Compact Minimal now follows Vinyl with Playlist beside Previous and centered playback; all eight README previews have been refreshed. Local Firefox checks cover 32 theme/color/width combinations; Chromium/WebKit and HACS checks passed in release workflow 40225144287.

## Follow-up validation — 1.1.0

- Confirm the compact Minimal light/dark proportions with the maintainer and validate it in a real Home Assistant dashboard, including touch controls and expanded volume.
- Validate the playlist picker in a live Home Assistant dashboard: non-admin permissions, native preferred-player selector, real playlist playback/queue replacement and grouped-player behavior. The maintainer reports the installed 1.1.0 works. Live library reads are independently verified; grouped-player and non-admin edge cases still need targeted validation.
- Validate installation/update, single resource registration, the visual editor and README rendering on Home Assistant 2026.11 Marketplace, including custom-repository and migrated HACS paths.

## Presentation

- Activate the supplied `assets/vinylmatrix-social-preview.png` in GitHub repository settings under **Social preview**. The image is published, but the custom preview is not yet configured.
