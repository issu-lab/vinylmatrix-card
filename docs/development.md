# Development and validation


Use Node.js 24 and pnpm 11.19.0 (the package manager version is pinned). The application requires Node 22.18+ for direct TypeScript unit tests; the pinned package manager may have a higher runtime requirement, so Node 24 is the supported development environment.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm build
pnpm test:distribution
pnpm dev --port 5177 --strictPort
```

Open `http://127.0.0.1:5177`. Add `?theme=minimal`, `?theme=classic`, `?theme=cassette` or `?theme=minimal_small` for a focused, interactive preview. The preview uses the generated bundle and two simulated players. It has no connection to Home Assistant. Rebuild after source changes. The only dependency allowed to run an installation build script is esbuild.

Browser checks, with the preview server running:

```sh
pnpm exec playwright install --with-deps chromium webkit --only-shell
pnpm test:browser
pnpm test:webkit
```

`PREVIEW_URL` can override the preview URL. `PLAYWRIGHT_MODULE` and `PLAYWRIGHT_BROWSERS_PATH` support an existing external test runtime. Chromium checks call `tests/screenshots.mjs` to regenerate eight equal 640 × 640 previews in `assets/`, using the original sample SVG in `dev/cover.svg`. Each real card is centered and scaled proportionally within its frame; no content is cropped or stretched. The README presents one row per theme, with Light and Dark columns. WebKit checks verify Minimal geometry in both colors from 240 to 900 px, visibility across player states and missing artwork, and play/pause. Both browser suites also run `tests/tonearm.mjs`, measuring the actual SVG stylus against the grooves and label at five progress positions, three widths and both colors. They cover seeking, clock updates, player handover, parking, missing timeline data, smooth transitions and reduced motion. `tests/cassette.mjs` runs in both engines, covering 10 size/color combinations, reel rotation, head lift/parking, essential controls, active-player handover, artwork fallback, service errors and reduced motion. These simulated checks do not replace validation on a physical iOS device or in Home Assistant.

### Structure

```text
src/player.ts             selection, capabilities, progress and safe artwork URLs
src/vinylmatrix-card.ts   rendering, animation lifecycle and guarded service calls
src/editor.ts            visual configuration editor
src/music-assistant.ts   registry targets, playlist response parsing and HA actions
src/playlists.ts         lazy playlist panel and asynchronous request guards
src/playlist-styles.ts   theme-aware playlist button and accessible panel
src/styles.ts            shared styles
src/minimal-styles.ts     reference proportions and Minimal styling
src/minimal-small-styles.ts compact sleeve, exposed vinyl and right-side controls
src/classic-styles.ts     turntable base and responsive Classic controls
src/classic-graphics.ts   dotted platter and S-shaped arm
src/cassette-graphics.ts  transparent shell, reels, tape path and lifting heads
src/cassette-styles.ts    flat Cassette colors, motion and responsive controls
src/graphics.ts          Minimal tonearm and shared icons
src/i18n.ts              English and Italian interface text
tests/                   unit and browser tests
dev/                     original development-only artwork
dist/vinylmatrix-card.js self-contained distribution bundle
```

## Distribution checks

Build from this project directory as the repository root. The validation workflow runs unit tests, TypeScript checks, bundle comparison, browser scenarios and HACS checks. It does not publish releases. HACS checks run against the standalone GitHub repository. Publish the built `dist/vinylmatrix-card.js` as a release asset after validation passes. Version 1.0.0 is promoted from 0.4.1 following the maintainer’s report of regular, trouble-free Home Assistant use on 2026-09-27. This is user-reported live experience, separate from the simulated browser checks; it does not establish a full device or Home Assistant version compatibility matrix.

For stable releases, retain the documented real-world validation basis and verify any behavior changes against it. For every release, review screenshots and configuration examples, verify the README on GitHub and Marketplace/HACS, and configure the repository social preview using `assets/vinylmatrix-social-preview.png`.

## Release 1.2.0

Prepared from beta.3, retaining its tested feature set and legacy configuration
aliases, with the approved magenta presentation and one Marketplace button.
Local checks passed: 35 unit/branding/distribution tests, TypeScript, reproducible
build and full Chromium scenarios, including library tabs, theme options and
32 native/fallback layouts. WebKit could not launch locally because
`libxslt.so.1` is absent. [CI 48559270256](https://github.com/issu-lab/vinylmatrix-card/actions/runs/48559270256)
subsequently passed Chromium, WebKit and HACS on release commit `37101a4`.
Stable [v1.2.0](https://github.com/issu-lab/vinylmatrix-card/releases/tag/v1.2.0)
is published with a 112,373-byte module; the downloaded file matches the local
build (SHA-256 `6ecabcf124d4ca16a6603e6dc7cb58ce75075dd1dad459144fb7811be73942c0`). Actual
Galaxy S8, non-admin/grouped playback and Marketplace migration checks remain
separate in the roadmap.

## Release 1.1.3

Published as a stable release from `fae3375faa74e887d8feed0ff665826b9708c1fe` after [validation run 40226382968](https://github.com/issu-lab/vinylmatrix-card/actions/runs/40226382968) passed Chromium, WebKit, HACS and all build/logic/documentation checks. The downloaded 99,801-byte module matches the tested bundle (SHA-256 `cbe4ff2a11e3c0a2d5fd5afaa4ff1b799df7e3a05a8acab2fc3f96d61a55dcd6`).

The maintainer reported only Minimal previews visible in Home Assistant after 1.1.2. All eight assets exist in that tag. The README now links directly to those version-pinned raw files instead of relying on relative URL rewriting. HTTP availability is checked separately from local gallery dimensions; confirmation in the Home Assistant viewer remains pending.

## Release 1.1.2

Published from `2228073d5674a87fa027108d39554e0f798bd143` after [validation run 40225848998](https://github.com/issu-lab/vinylmatrix-card/actions/runs/40225848998) passed, including Chromium, WebKit and HACS. The downloaded release module matches the tested build (SHA-256 `cb7a1dcf0c6bfd92f39985077d8a21d551c0d902069ea2f14f56a64053855d75`).

This packaging update includes the renamed README preview assets and their capture/test mappings in a tagged release. Runtime behavior is unchanged from 1.1.1; only the module version label changes. Existing live-validation follow-ups still apply.

## Release 1.1.1

Published as [v1.1.1](https://github.com/issu-lab/vinylmatrix-card/releases/tag/v1.1.1) from `06c93b9393fce33aeaeeb5d68edbc12972492703`. [Validation run 40225144287](https://github.com/issu-lab/vinylmatrix-card/actions/runs/40225144287) passed logic, documentation, distribution, reproducible build, Chromium, WebKit and HACS checks. The downloaded 99,801-byte release asset matches the tested bundle byte-for-byte (SHA-256 `05c75b84981fd6fd55b38332492739ae84b6158a0c2054544c77d00484aa463f`).

This maintenance release updates the four theme names, integrates playlist controls into each approved layout, and refreshes all eight equal-size gallery previews. Persisted YAML theme keys remain unchanged. Local Firefox scenarios passed across 32 theme/color/width combinations. Live Home Assistant confirmation of the new layouts and Marketplace 2026.11 migration remain follow-ups.

## Release 1.1.0

The maintainer authorized publishing the combined update on 2026-10-24, with live Home Assistant 2026.11 installation and migration checks deferred until their upgrade. Live playlist playback, selector rendering and non-admin/group behavior remain follow-up checks in the roadmap. No Home Assistant deployment is performed as part of this release.

Local release checks passed: 13 player tests, 7 Music Assistant tests, 6 documentation checks, 2 distribution checks, TypeScript and a reproducible production build. The first release workflow passed HACS and the full Chromium suite; WebKit exposed a timing-sensitive Minimal Small animation assertion. That check now samples actual CSS animation frames at known times, matching the existing cassette test, while still asserting running/paused states and reduced motion. The distributable is unchanged. The complete [release workflow](https://github.com/issu-lab/vinylmatrix-card/actions/runs/40174520068) subsequently passed on `bde482636222421a91b9623baab49386ed6f316c`: Chromium and WebKit both covered the original themes, Minimal Small and the playlist panel, and HACS validation passed without ignored checks.

[Version 1.1.0](https://github.com/issu-lab/vinylmatrix-card/releases/tag/v1.1.0) was published on 2026-10-25 from that tested commit as the latest stable release. The downloaded `vinylmatrix-card.js` matches the local build byte-for-byte: 98,109 bytes, SHA-256 `42fedc6ffa27b34ec5f21398be21758dac51b8edf6e8714bad7aad4c409b9a5c`. The README and public GitHub description now include all four themes and Music Assistant playlists. Live validation remains separate and pending as listed above.

The earlier preparation audit below is retained as historical evidence.

## Marketplace readiness

Historical pre-publication audit refreshed: 2026-10-24 (initial preparation: 2026-10-21). Originally prepared as 1.0.1; included at audit time in **1.1.0, then unpublished**, alongside the theme changes dated 2026-10-24. At audit time the public version was 1.0.0 at commit `5e838b2ddc89d90ae191c138ec97a3b4f6da3ee7`; its recorded [validation run](https://github.com/issu-lab/vinylmatrix-card/actions/runs/36299663148) passed. That older run is not validation of this local update.

The documented 2026.11 distribution contract already matches this card: root `hacs.json`, explicit `vinylmatrix-card.js`, built single-file module in `dist`, and the same asset attached to releases. Lit is bundled. Keep `content_in_root` unset so release/dist lookup works. `render_readme` is retained for legacy HACS; Marketplace ignores unrecognized keys. No new minimum Home Assistant version is imposed because the card itself does not use a 2026.11-only API.

The README now distinguishes Marketplace and legacy HACS, includes both repository buttons, and explains `/local/community/` alongside the compatible `/hacsfiles/` path. The new distribution tests catch a missing/wrongly located module and a stale version in the build. CI runs them after building and adds a daily schedule to the existing push, pull request and manual checks. The HACS job keeps `category: plugin`, skips no checks, and disables PR comments so read-only permissions suffice. Hassfest is for integrations and is not applicable to this dashboard module.

At the original 1.0.1 preparation: 13 player tests, 6 documentation/branding checks, 2 distribution checks, TypeScript and production build passed. That earlier module differed from stable 1.0.0 only in its version label; the current 1.1.0 module also includes the new theme and rotation changes. Chromium and WebKit suites were attempted but stopped at launch: the required `chromium_headless_shell-1234` and `webkit-2336` executables are absent. No dependencies or browsers were installed. No live Home Assistant or Marketplace installation was performed, and the updated workflow has not run remotely. See the [roadmap](../ROADMAP.md) for release gates.

Readiness recheck on 2026-10-24, against the prepared 1.1.0 at `df3f14f`:

| Check | Result |
|---|---|
| Manifest and layout | Root `hacs.json`, `filename: vinylmatrix-card.js`, no root-only or ZIP override; category `plugin` in links and validation. No manifest changes needed. |
| Built module | TypeScript and production build passed; rebuilding reproduced the committed bundle byte-for-byte. The 98,109-byte file parses as an ES module with no external static imports. |
| Automated packaging/documentation | 2 distribution and 6 README/branding checks passed. |
| Installation badges | Both official SVG badge URLs returned HTTP 200 with `image/svg+xml`. Both My Home Assistant links returned HTTP 200 and the expected repository-link pages, with `owner=issu-lab`, `repository=vinylmatrix-card`, `category=plugin`. This verifies link availability, not installation in a user's instance. |
| README | Marketplace 2026.11 instructions, legacy HACS path, migration and single resource registration agree with the official docs. The README explicitly separates public 1.0.0 from unpublished 1.1.0. |
| GitHub release and catalog | Public latest release is v1.0.0 with its `vinylmatrix-card.js` asset. Repository is public, active, has topics and issues enabled. It is not present in `hacs/default`'s `plugin` list. |
| Remaining validation | Updated remote CI, live Marketplace install/update, migrated HACS resource registration and live playlist playback are still pending. This audit does not certify those paths. |

The reviewed module SHA-256 is `42fedc6ffa27b34ec5f21398be21758dac51b8edf6e8714bad7aad4c409b9a5c`. Its public release asset must be rebuilt and compared again when publishing. No remote metadata, Home Assistant configuration or releases were changed by this audit.

Official sources checked for this audit:

- [Marketplace behavior and migration](https://contributors.home-assistant.io/marketplace/how-it-works/)
- [Dashboard packaging and resource registration](https://contributors.home-assistant.io/marketplace/guides/dashboard/)
- [Manifest keys](https://contributors.home-assistant.io/marketplace/reference/hacs-json/)
- [Validation action and install checks](https://contributors.home-assistant.io/marketplace/reference/validation/)
- [Catalog and old/new My Home Assistant links](https://contributors.home-assistant.io/marketplace/guides/catalog/)

## Minimal Small verification — 2026-10-24

Prepared 1.1.0 adds the compact theme and sets the default vinyl period to 12 seconds. `tests/minimal-small.mjs` is shared by Chromium/WebKit and an optional Firefox smoke runner. It checks all three vinyl defaults, ten width/color layouts from 240 to 900 px, a stationary square sleeve and exposed record, actual rotation, five stopped states, playback/seek/volume commands, missing artwork, streams and player handover. Chromium/WebKit also check reduced motion.

The shared scenarios passed in the system Firefox using simulated players. Two actual Minimal Small screenshots were captured as matching 640 × 640 frames. Player tests (13), documentation checks (6), distribution checks (2), TypeScript and the build pass. Full Chromium/WebKit suites remain pending because their matching executables are absent; no browser or dependency installation was performed. Neither the new theme nor playlist playback has been deployed to Home Assistant. The playlist chooser was subsequently added as described below.

For the optional Firefox runner, use a fresh disposable profile and the loopback [WebDriver BiDi endpoint](https://developer.mozilla.org/en-US/docs/Web/WebDriver/How_to/Create_BiDi_connection):

```sh
mkdir -p /tmp/vinylmatrix-firefox-profile
firefox --headless --no-remote --profile /tmp/vinylmatrix-firefox-profile --remote-debugging-port 9222
# In a second terminal, with the preview server running:
node tests/firefox-smoke.mjs
# Optionally regenerate all eight README previews with playlists visible:
CAPTURE_GALLERY=1 node tests/firefox-smoke.mjs
```

Close the disposable Firefox process after testing. `FIREFOX_BIDI_URL` overrides the endpoint. This smoke check complements rather than replaces the full Playwright regression suites.

## Theme names and playlist control placement — 1.1.1

Display names are now Vinyl (`minimal`), SL1200 (`classic`), Tape Deck (`cassette`) and Minimal (`minimal_small`). Only the labels change; normalization and persisted values remain unchanged. The editor is checked in the browser for all four value/label pairs.

Version 1.1.1 places Vinyl’s icon-only trigger in its free lower-left transport slot, with a full-length progress bar and unchanged existing controls. The button inherits the same size and unbordered styling as the adjacent transport controls; its accessible label and tooltip remain. SL1200 uses a text-only Playlist key at the lower-right of the deck, sharing the 33/45 keys’ dark rectangular styling. The volume slider is shortened from below and centered above the key. Its hit area is at least 56 × 28 px and stays clear of the platter, start/speed buttons and volume control. Tape Deck uses five equal-width rectangular keys ordered Playlist, Previous, Play/Pause, Next, Volume. The central key is Play/Pause, and the progress bar is full width again. With playlists hidden or Music Assistant absent, its previous four-key layout remains. Compact Minimal uses the same five-control order with an icon-only Playlist button beside Previous, a centered Play/Pause button and a full progress bar. It retains its original four controls when playlists are unavailable or disabled. The panel component remains mounted below the card content but is hidden when closed, preserving lazy discovery and in-flight request guards. Its open-state event updates the external button's accessible state; Escape returns focus to that button. Firefox checks assert no extra closed-card height, unchanged Vinyl/SL1200 transport geometry, trigger containment, Vinyl’s free left slot, SL1200’s deck-switch containment and non-overlap, Tape Deck and compact Minimal’s key order and centered playback button, visible labels, usable seeking width, focus restoration and the existing playlist behavior across 32 theme/color/width combinations. Chromium/WebKit reruns passed in the release workflow; live dashboard confirmation remains pending.

All eight gallery images are captured from the actual card at 640 × 640 with playlists enabled and the panel closed. The shared `prepareThemeFrame` helper preserves proportions, freezes motion for capture, and checks frame dimensions, card containment and trigger visibility.

## Music Assistant playlist contract

The picker uses Home Assistant's authenticated connection, with no direct Music Assistant server credentials. Opening the panel reads `config/entity_registry/list` and intersects enabled `music_assistant` entities with the card's configured IDs plus optional `playlist_entity`. The registry's `config_entry_id` scopes library reads. Explicit destinations never silently fall back, and active-player changes do not retarget an open panel.

`callWS` sends `call_service` for `music_assistant.get_library`, with `return_response: true`, `media_type: playlist`, a page size of 25, offset, name ordering and optional search. Home Assistant's WebSocket result uses `response.items` (the REST envelope is different). Names, URI and top-level `image` are read from each item. Images pass the shared URL sanitizer; unavailable art gets an icon. Selecting an item calls `music_assistant.play_media` with its URI, `media_type: playlist`, `enqueue: replace` and one explicit entity ID.

Request generations discard late responses after searches, target changes, closing, disconnection or reconfiguration. Playback is guarded against double taps and unavailable targets. Calls time out after 15 seconds, without automatic retries; a timeout on playback reports unconfirmed playback rather than asserting that nothing played. Entity discovery and library reads run only when the panel opens or the user requests more data.

The optional `?playlists=1` preview parameter and **Toggle Music Assistant** development button enable simulated playlist data. `tests/music-assistant.test.mjs` covers ownership, destination selection, response parsing, request payloads, pagination and timeouts. `tests/playlists.mjs` exercises the real components with mocked HA services, shared between the browser runners. `TEST_SUITE=playlists node tests/firefox-smoke.mjs` runs just the playlist browser scenarios.

References: [HA WebSocket responses](https://contributors.home-assistant.io/core/internals/websocket-api/), [Music Assistant library](https://www.home-assistant.io/actions/music_assistant.get_library/) and [playlist playback](https://www.home-assistant.io/actions/music_assistant.play_media/). Live read-only inspection on HA 2026.10.2 / Music Assistant 2.10.8 confirmed playlist URIs and string artwork URLs. Seven Music Assistant unit tests and the playlist browser scenarios passed locally in system Firefox, including 32 layout combinations. Real playback, live selector rendering and non-admin permissions remain follow-up checks in the roadmap, explicitly deferred by the maintainer when authorizing publication.

## Branding sources

The editable banner and social preview are in `source/`. Their generator uses the approved Exo 2 Bold (700) and Inter Semibold (600) fonts. The iSSU wordmark is an unchanged crop from the canonical banner; the Open Homelab footer asset is copied unchanged. See `source/README.md` for regeneration.

## Player selection validation

The editor uses `ha-selector` with `entity.filter.domain: media_player` and excludes players selected in other rows. It accepts `value-changed` only for media-player IDs. If native selector components are not loaded, a searchable native input/select pair filters friendly names and IDs. Browser tests cover this fallback and the properties/events passed to the native selector; they do not substitute for live Home Assistant rendering.

## Technical references


- [Home Assistant entity selector source](https://github.com/home-assistant/frontend/blob/dev/src/components/ha-selector/ha-selector-entity.ts)
- [Home Assistant custom cards](https://developers.home-assistant.io/docs/frontend/custom-ui/custom-card/)
- [Media player entity contract](https://developers.home-assistant.io/docs/core/entity/media-player/)
- [Media player actions](https://www.home-assistant.io/integrations/media_player/)
- [Marketplace dashboard repository requirements](https://contributors.home-assistant.io/marketplace/guides/dashboard/)
- [Marketplace validation and HACS action](https://contributors.home-assistant.io/marketplace/reference/validation/)


[Back to the project overview](../README.md)


## Local library-tabs update — 2026-12-04

The four tabs use the existing authenticated Home Assistant connection. `get_library` remains paginated with `offset` for saved items. Global `search` is scoped to the selected integration entry and singular media type, with `library_only: false` and a limit of 25; it has no offset contract, so the UI asks the user to refine a full result set. Empty global queries do not call the service. Missing search support is shown explicitly.

Artist and album rows navigate via `media_player/browse_media`, using the pinned entity and the exact returned URI. Artist children are albums and album children are tracks; their returned order is preserved. Playback uses the item type, even inside another tab, and replaces the target queue only after an explicit play action. Generation guards invalidate late list/search/browse responses. Controls are locked while starting playback; errors do not automatically repeat playback.

The legacy `library_type` setting remains accepted as an initial tab, but the editor no longer fixes the content category. The last selected tab is retained in component memory when closing and reopening; it is not persisted across browser reloads or card recreation.

Browser coverage is in `tests/library-tabs.mjs`, shared by Chromium, WebKit and the optional Firefox runner. `CAPTURE_LIBRARY=1` captures light/dark panel previews to `/tmp/vinylmatrix-library-tabs-<color>.png`. These captures use the real bundled card and simulated services, not live Home Assistant playback.

Local verification passed: TypeScript, unit/documentation/distribution tests, reproducible production build, Firefox regressions across 32 theme/color/width combinations, and the new tab/navigation suite including eight 240 px theme/color layouts. Light and dark screenshots were visually inspected. Chromium/WebKit reruns and live Home Assistant validation remain pending; no push, release or live playback was performed for this update.


## Release 1.2.0-beta.2 — 2026-12-04

Published from `e863f6535bd68569b44677ce558085d27fdbd5f4` after [workflow 47278454477](https://github.com/issu-lab/vinylmatrix-card/actions/runs/47278454477) passed, including Chromium, WebKit and HACS. The public release module matches the tested bundle (SHA-256 `6cda3e8f9f6a836a007c147917b05364205d5baaf46e120f426a86b122560bf3`). The release-pinned README panel image was downloaded publicly and matches the committed screenshot. The release is a prerelease, stable Latest remains v1.1.3, and main remains `410158d9ab8683ca0858c6f97072a734c664baf2`. Live Home Assistant validation remains open; issue #1 was not modified.

## Legacy container layout fallback

`src/legacy-layout.ts` activates only if `CSS.supports` rejects container units or
inline-size containers. It resolves the card's existing CSS against its own
untransformed width and evaluates the existing max-width container breakpoints.
ResizeObserver updates the fallback when the card changes size; disconnect
removes listeners and restores the original styles. This is not a general CSS
polyfill: newly added container-query syntax must be supported explicitly.

`tests/legacy-layout.mjs` first rejects cqi declarations to reproduce the zero-height
Vinyl deck and overlap, then compares native and fallback geometry/font sizes
for four themes, two colors and widths 240/320/360/480. It also checks resize,
hide/show and reconnect. Chromium and Firefox pass, alongside existing theme,
tonearm and library tests. This simulates missing CSS capabilities, not the
Galaxy S8 browser itself; its WebView version and physical validation remain open.
WebKit is included in the regression suite. Its resize check waits for observed
geometry instead of a fixed delay. Fallback style writes run in requestAnimationFrame
to avoid WebKit ResizeObserver notification loops. No live playback or dashboard changes were made.

## Release 1.2.0-beta.3 — 2026-12-05

Theme settings now use canonical YAML values (`vinyl`, `sl1200`, `tape_deck`,
`compact`). Legacy values are normalized on input and saved canonically after
an editor change; existing layouts are retained. Internal CSS class names remain
private and are mapped separately.

Vinyl and Compact use blurred artwork under contrasting light/dark gradient
overlays; this requires no canvas pixel extraction or cross-origin image reads.
`artwork_background: false` restores their original CSS. The artwork error path
removes the colored backdrop until a new image arrives. Vinyl uses a fixed 12 px
corner radius, including when Home Assistant sets a zero radius globally.

Local checks cover canonical/legacy theme equivalence, editor saves preserving
other options, both color modes, background toggle, artwork failure/recovery and
the legacy-layout regression. Chromium, Firefox and WebKit pass their browser suites;
TypeScript, build, unit, branding and distribution checks also pass. CI and physical Galaxy S8 checks remain separate release/live verification steps.

Published beta.3 from `2b89b0107a27c77c414f1f4158d04e740a7220cc` after
[validation 47527110104](https://github.com/issu-lab/vinylmatrix-card/actions/runs/47527110104)
passed Chromium, WebKit, HACS, build reproducibility and all package checks.
The unauthenticated public download is 112,380 bytes and matches the commit
(SHA-256 `bb3c9aa76a39afeefa0407db19f31f5aed54ce47def22d1c3f26c61822028530`).
The banner, social preview, library screenshot and all eight theme previews were
also downloaded publicly and matched byte-for-byte. The tag is a pre-release;
Latest remains v1.1.3 and main remains unchanged. Physical Galaxy S8/Home
Assistant validation is still required.
