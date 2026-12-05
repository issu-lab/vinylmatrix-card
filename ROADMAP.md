# VinylMatrix Card roadmap

## Beta.3 live validation

- Test canonical theme names when saving existing cards from the GUI; confirm old YAML layouts stay unchanged. Check Vinyl and Compact artwork backgrounds in light/dark mode, disable/enable the option and try bright, dark and missing covers on the Galaxy S8.

## Galaxy S8 layout validation

- After an authorized release/install, reload VinylMatrix on the Galaxy S8 and verify Vinyl in portrait and landscape: platter above title/artist, readable seek and transport controls, tonearm visible and parked while idle. Record the Android System WebView/browser version; the actual device cause is not yet confirmed. No dashboard changes are needed.
- Run the new legacy-layout regression on WebKit in CI; the local WebKit binary is unavailable. Chromium and Firefox pass the simulated missing-container-unit case and all 32 native/fallback theme/color/width comparisons.

## Library-tabs beta

- Verify the four tabs, global provider search and artist/album browsing in Gianluca’s Home Assistant, including actual playback, non-admin users and grouped destinations.

## Follow-up validation — 1.1.1

- Confirm the four updated playlist layouts in a live dashboard after updating. Compact Minimal now follows Vinyl with Playlist beside Previous and centered playback; all eight README previews have been refreshed. Local Firefox checks cover 32 theme/color/width combinations; Chromium/WebKit and HACS checks passed in release workflow 40225144287.

## Follow-up validation — 1.1.0

- Confirm the compact Minimal light/dark proportions with the maintainer and validate it in a real Home Assistant dashboard, including touch controls and expanded volume.
- Validate the playlist picker in a live Home Assistant dashboard: non-admin permissions, native preferred-player selector, real playlist playback/queue replacement and grouped-player behavior. The maintainer reports the installed 1.1.0 works. Live library reads are independently verified; grouped-player and non-admin edge cases still need targeted validation.
- Validate installation/update, single resource registration, the visual editor and README rendering on Home Assistant 2026.11 Marketplace, including custom-repository and migrated HACS paths.

## Presentation

- At stable publication, publish the prepared magenta banner and footer through the existing README URLs, then verify GitHub/HACS rendering.
- Upload the updated `assets/vinylmatrix-social-preview.png` in GitHub repository settings under **Social preview**. The magenta artwork is included in beta.3; verify the active preview after uploading it.
