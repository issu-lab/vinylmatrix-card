<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/main/assets/vinylmatrix-banner-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/main/assets/vinylmatrix-banner-light.png">
  <img src="https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/main/assets/vinylmatrix-banner-light.png" alt="VinylMatrix Card" width="100%">
</picture>

<div align="center">

[![Status](https://img.shields.io/badge/status-stable-2ea44f?style=flat-square)](#project-status)
[![Home Assistant](https://img.shields.io/badge/Home%20Assistant-dashboard-41BDF5?style=flat-square&logo=homeassistant&logoColor=white)](https://www.home-assistant.io/)
[![Marketplace](https://img.shields.io/badge/Marketplace-custom_repository-F800FF?style=flat-square)](#installation)
[![License](https://img.shields.io/badge/license-MIT-F800FF?style=flat-square)](LICENSE)

| In action | Explore the themes |
| :---: | :---: |
| <img src="https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/main/assets/vinyl-in-action.gif" alt="Vinyl pauses, resumes and changes tracks with the tonearm and artwork in motion" width="320"> | <img src="https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/main/assets/vinylmatrix-themes.gif" alt="Vinyl, SL1200, Tape Deck and Compact during playback" width="320"> |

**A turntable and cassette music card for Home Assistant.**

VinylMatrix brings album artwork and animated turntable or cassette mechanisms to your dashboard. Configure your media players once; the card follows the one that is playing.

</div>

---

## Project Status

**Version 1.2.0:** consolidates the beta library tabs, artist/album/track navigation, canonical theme names, optional artwork backgrounds and legacy-WebView layout fallback. Existing YAML aliases remain supported.

| Field | Current state |
|---|---|
| **Maturity** | 🟢 Stable |
| **Used in my homelab** | ✅ Regular use in Home Assistant |
| **Recommended for everyday use** | ✅ For the documented features |
| **Setup difficulty** | 🟡 Intermediate — custom repository |
| **Documentation** | ✅ Installation, configuration and development |
| **Current version** | `1.2.0` — stable ([release](https://github.com/issu-lab/vinylmatrix-card/releases/tag/v1.2.0)) |
| **Validation** | Automated logic, packaging and browser checks; see [development](docs/development.md#release-120) for release evidence. The maintainer reports playlist playback works; targeted player edge cases and Marketplace installation/migration on 2026.11 remain to be verified. |
| **Distribution** | Custom repository: Marketplace on Home Assistant 2026.11+, HACS on earlier versions; not in the shared default catalog |

Version 1.1.3 uses direct, version-pinned image URLs for the README in Home Assistant. Version 1.1.2 includes the corrected preview filenames and README links. Version 1.1.1 refines playlist placement in every theme, renames the styles and refreshes the gallery. Version 1.1.0 added Music Assistant playlists, the compact layout (then named Minimal Small), slower vinyl animation and Marketplace installation instructions. Existing card configurations remain valid. The original themes and controls have been used regularly in Home Assistant since the first stable release; targeted playlist edge cases and the 2026.11 migration still need live validation. Automated checks do not establish compatibility with every player, browser or Home Assistant version.

---

## Why It Exists

Music deserves a recognizable place on a dashboard. VinylMatrix combines the familiar movement of a record player with a compact interface that puts album artwork first.

It works with existing Home Assistant media players, keeping the same experience across different devices and music integrations.

---

## Features

- 🎵 Album artwork, track title, artist and active player.
- 🔄 Automatic selection from an ordered list of media players.
- 💿 Rotating record and a tonearm that follows track progress, returning to rest when playback stops or pauses.
- 🎛️ Play/pause, previous/next, volume and seeking when supported by the player.
- 📼 Transparent Tape Deck style with rotating reels, lifting playback heads and compact artwork/progress.
- 📚 Music Assistant library panel with Playlist, Album, Artist and Track tabs, shared search, artwork and an explicit playback destination.
- 🎨 Four selectable styles with automatic, light and dark colors.
- 🖱️ Visual configuration editor and YAML support.
- 🌍 English and Italian, with automatic language selection.
- ♿ Keyboard controls, accessible labels and reduced-motion support.

The card is standalone: it does not require other custom cards, external fonts or a separate music provider account.

---

## How It Works

The playing player takes priority. If several players are playing, VinylMatrix keeps the one already displayed; on first load, the first playing entry in the configured list wins.

When nobody is playing, the last available player remains visible so its artwork and resume control stay accessible. If that player becomes unavailable, the card falls back to the first available configured entry. If all are unavailable, it shows an unavailable state.

The record rotates only during `playing`. Vinyl, Compact and SL1200 at its default 33 setting share a relaxed 12-second revolution. In both Vinyl and SL1200, the arm gradually moves from the outer grooves toward the label as the track advances, stopping short of the artwork. It follows position updates after seeking and the selected player when playback changes devices. Radio streams or tracks without a usable duration/position keep a fixed playing position.

The arm returns to its support during pause, idle, buffering or unavailability. Reduced motion disables spinning and makes the arm change position without animation.

Compact keeps a stationary square sleeve on the left, with a strip of spinning vinyl visible behind it. Reflections along the grooves and two sepia marks on the label make the rotation easier to see. Track information, progress and essential controls sit on the right; volume expands below. It supports the same light, dark and automatic color modes.

In Tape Deck, both reels rotate while playing and the playback heads rise to the tape. Pause, stop, buffering and unavailable states stop the reels and lower the heads. Reduced motion disables reel rotation and makes the heads move instantly. The four rectangular buttons control previous track, play/pause (or stop when supported instead), next track and volume.

Selection itself sends no commands. Playback controls target the displayed entity, and a seek or volume gesture is canceled if the active player changes. Seeking is also canceled when the track changes.

---

## Interface

**Theme names match YAML:** new configurations use the values below. Legacy names remain accepted and retain the same layout. Editing any setting in the GUI saves the corresponding canonical name; simply opening the editor does not rewrite your configuration.

| Editor | YAML `theme` | Accepted legacy value |
|---|---|---|
| Vinyl | `vinyl` | `minimal` (also `ambient`) |
| SL1200 | `sl1200` | `classic` |
| Tape Deck | `tape_deck` | `cassette` |
| Compact | `compact` | `minimal_small` |

Vinyl has subtly rounded 12 px corners. Vinyl and Compact use a blurred, artwork-colored gradient by default, with neutral light/dark overlays for readable controls. Disable **Background from album artwork** in the editor, or set `artwork_background: false`, to restore their original background. Missing or failed artwork also uses the original background. SL1200 and Tape Deck are unaffected.

The eight previews below show version 1.2.0 with the Library button. Each 640 × 640 screenshot shows the actual card with sample artwork and simulated Music Assistant, preserving its original proportions.

| Light | Dark |
|---|---|
| **Vinyl · default**<br>![Vinyl in light mode](https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/v1.2.0/assets/vinyl-light.png) | **Vinyl · default**<br>![Vinyl in dark mode](https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/v1.2.0/assets/vinyl-dark.png) |
| **SL1200**<br>![SL1200 in light mode](https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/v1.2.0/assets/sl1200-light.png) | **SL1200**<br>![SL1200 in dark mode](https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/v1.2.0/assets/sl1200-dark.png) |
| **Tape Deck**<br>![Tape Deck in light mode](https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/v1.2.0/assets/tape-deck-light.png) | **Tape Deck**<br>![Tape Deck in dark mode](https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/v1.2.0/assets/tape-deck-dark.png) |
| **Compact**<br>![Compact in light mode](https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/v1.2.0/assets/compact-light.png) | **Compact**<br>![Compact in dark mode](https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/v1.2.0/assets/compact-dark.png) |

**Vinyl** puts the record and artwork first. **Compact** is a compact horizontal sleeve-and-record layout. **SL1200** adds a turntable base, S arm and physical controls. **Tape Deck** exposes the tape mechanism, with champagne-gold iSSU reels and four rectangular keys.

---

## Installation

The Marketplace button below opens VinylMatrix Card in your Home Assistant instance. Install or update to **1.2.0**, then reload the browser to load the updated module. The consolidated beta features no longer require a pre-release.

### Marketplace — Home Assistant 2026.11 and later

Home Assistant's [Marketplace documentation](https://contributors.home-assistant.io/marketplace/how-it-works/) describes the built-in store under **Settings → Marketplace** starting with 2026.11. These instructions prepare for that transition; installation on 2026.11 has not yet been tested for this card.

<div align="center">

[![Open VinylMatrix Card in the Home Assistant Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=issu-lab&repository=vinylmatrix-card&category=plugin)

</div>

1. Open the button in your Home Assistant instance. A custom repository requires a GitHub connection.
2. Confirm adding `issu-lab/vinylmatrix-card` as a custom repository if prompted, then install the card. Its category is **Dashboard** (`plugin` in the link).
3. Reload the browser, edit a dashboard and choose **Add card → VinylMatrix Card**.
4. Select your media players and preferred style.

Marketplace registers the JavaScript module at `/local/community/vinylmatrix-card/vinylmatrix-card.js`, with a version query for cache refresh. If you manage resources in YAML, follow the resource instructions shown during installation. Use one resource entry for the card; do not add a second copy alongside an existing entry or `extra_module_url`.

VinylMatrix is a dashboard card, not a device integration. It is not included in the shared default catalog; installing a custom repository does not add it to that catalog.

### HACS — Home Assistant 2026.10 and earlier

If needed, open **HACS → ⋮ → Custom repositories**, add `https://github.com/issu-lab/vinylmatrix-card` with category **Dashboard**, then download it and reload the browser. Add VinylMatrix through the dashboard editor. The legacy resource is `/hacsfiles/vinylmatrix-card/vinylmatrix-card.js` (JavaScript module).

When upgrading to 2026.11, Marketplace takes over installed and custom repositories from HACS. Existing `/hacsfiles/` URLs remain supported; use `/local/community/` for manually maintained resources following the migration prompt. Do not reinstall HACS on 2026.11. See the [official migration details](https://contributors.home-assistant.io/marketplace/how-it-works/) and [repository links](https://contributors.home-assistant.io/marketplace/guides/catalog/).

### Manual installation

Download `vinylmatrix-card.js` from the [latest release](https://github.com/issu-lab/vinylmatrix-card/releases/latest), or build it from source:

1. Copy `vinylmatrix-card.js` (or `dist/vinylmatrix-card.js` after a local build) to Home Assistant's `www/` directory.
2. Add `/local/vinylmatrix-card.js` as a dashboard resource with type **JavaScript module**.
3. Refresh the browser, edit a dashboard and choose **Add card → VinylMatrix Card**.
4. Select your media players and preferred style in the visual editor.

Keep a copy of the dashboard configuration and any previous resource before replacing them. Restore those copies to roll back.

---

## Configuration

```yaml
type: custom:vinylmatrix-card
entities:
  - media_player.living_room
  - media_player.office
theme: vinyl
color_mode: auto
language: auto
```

| Option | Default | Purpose |
|---|---|---|
| `entities` | Required unless `entity` is used | Ordered list of media player entity IDs. |
| `entity` | — | Single-player shorthand. `entities` takes precedence if both are present. |
| `name` | Player's friendly name | Optional player label; the track title stays separate. |
| `theme` | `vinyl` | `vinyl`, `compact`, `sl1200` or `tape_deck`; legacy values are mapped as above. |
| `artwork_background` | `true` | Artwork-colored, blurred background on Vinyl and Compact only. `false` restores their original background. |
| `show_playlists` | `true` | Show the library button when the Music Assistant integration is available. |
| `playlist_entity` | Automatic | Optional preferred Music Assistant player for library playback. |
| `library_type` | `playlists` | Optional initial tab: `playlists`, `albums`, `artists` or `tracks`. The panel always exposes all four tabs; existing beta configurations remain valid. |
| `color_mode` | `auto` | Follow Home Assistant, or force `light` / `dark`. |
| `language` | `auto` | Follow Home Assistant, or choose `en` / `it`. Other languages fall back to English. |

In the visual editor, search for a media player by friendly name or entity ID. Only `media_player` entities are offered; players already selected in another row are excluded. The row order defines startup priority.

Choose a style in the visual editor, or set `theme: tape_deck` / `theme: compact` in YAML. Vinyl remains the default for existing and new configurations.

SL1200’s 33/45 buttons change the record animation speed only: 33 uses 12 seconds per revolution and 45 uses 8.8 seconds. These are decorative speeds. They do not change the playback speed of your audio.

Configurations saved with the retired `vinyl` or `ambient` style open Vinyl automatically.

### Music Assistant library

![Music Assistant library tabs in dark mode](https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/v1.2.0/assets/library-tabs-dark.png)

Actual card with simulated music data, shown in Italian. The same panel follows each theme’s light/dark colors.

**Playlist controls in 1.1.1:** Vinyl places the icon-only Playlist button in the free lower-left control slot, restoring the full progress bar. SL1200 uses a text-only Playlist key inside the deck, at the lower-right corner beneath a shortened, aligned volume slider, with the same dark rectangular finish as the 33/45 keys. Tape Deck places five matching keys in the order Playlist, Previous, Play/Pause, Next, Volume, with Play/Pause centered. Compact uses the same five-control order, with an icon-only Playlist button beside Previous, centered Play/Pause and a full progress bar. Without Music Assistant or with playlists disabled, the original controls remain. A closed playlist panel uses no extra row.

With the official Music Assistant integration installed, the existing button opens **Library** in every theme. Select **Playlists**, **Albums**, **Artists** or **Tracks** directly in the panel. It opens on Playlists by default and remembers the last tab while that card instance remains mounted (until reload/recreation). Existing `library_type` values set only its initial tab. Search text stays in place when switching tabs. The card uses your existing Home Assistant connection; no server URL, token, helper, script or additional custom card is needed.

Only players belonging to the Music Assistant integration can play items from the picker. The initial destination is the active Music Assistant player, otherwise the first available Music Assistant player in the configured list. The destination is shown in the panel and remains fixed while it is open, even if the card switches to another playing entity. You can choose another configured Music Assistant player in the panel. Multiple Music Assistant servers are supported: the library follows the selected player's integration instance.

Choose a preferred player in the visual editor or set `playlist_entity`. It can be outside `entities`; add it to `entities` as well if you want the card's artwork and transport controls to follow it after starting playback. An invalid preferred player never silently redirects playback to a different speaker. Home Assistant's native selector filters this field to Music Assistant media players; the standalone fallback lists media players and ownership is checked when opening the panel.

```yaml
type: custom:vinylmatrix-card
entities:
  - media_player.music_assistant_living_room
theme: compact
show_playlists: true
library_type: albums
playlist_entity: media_player.music_assistant_living_room
```

Opening an artist shows its albums; opening an album shows its tracks. Neither action starts playback. Selecting a playlist, a track or **Play album** requests immediate playback and **replaces the chosen player's queue**. The library closes as soon as you request playback. If the request fails or times out, it reopens with your results and an error message. Check the player before trying again. The destination remains pinned while browsing, even if another player starts playing. The panel states the queue behavior before selection. To hide the feature, set `show_playlists: false` or disable it in the editor. Without Music Assistant, the button stays hidden and ordinary media-player controls continue to work.

The integration must provide [`music_assistant.get_library`](https://www.home-assistant.io/actions/music_assistant.get_library/) and [`music_assistant.play_media`](https://www.home-assistant.io/actions/music_assistant.play_media/), and your Home Assistant user must be allowed to read the entity registry and call these actions. **My library** lists saved items with paginated search. **All services** uses `music_assistant.search`, requires a query and returns up to 25 results for the selected tab; refine the query for more results. This action has no offset pagination. If the integration does not expose global search, the panel reports it explicitly. Artist/album details use Home Assistant’s `media_player/browse_media` WebSocket API for the selected destination. Loading, empty libraries, unavailable players and service errors are shown in the panel; requests time out without automatic playback retries.

For a single player without additional options:

```yaml
type: custom:vinylmatrix-card
entity: media_player.living_room
```

---

## Known Limitations

- VinylMatrix includes a tested layout fallback for WebViews without CSS container units. It reserves space for the Vinyl platter and scales all themes from the card width. The reported Galaxy S8 overlap was reproduced by rejecting container-unit declarations; validation on that phone is still pending.

- The stable designation is based on regular Home Assistant use and automated regression tests. Compatibility with every media player integration or Home Assistant version is not guaranteed.
- Browser scenarios run in Chromium, with additional Vinyl layout checks in WebKit and shared tonearm/Tape Deck geometry, playback and motion checks in both engines. There is no exhaustive compatibility matrix covering physical devices and Home Assistant versions.
- Available controls depend on the features reported by the selected player. Unsupported controls are disabled.
- Live streams without a finite duration cannot seek. Missing duration or position is displayed as `—:—`.
- When playback stops or the player enters standby, the sepia iSSU logo appears on an ivory record label in Vinyl and SL1200 and on a square sleeve in Compact and Tape Deck. Pausing keeps the current artwork.
- Unavailable cover images use a built-in placeholder. Artwork URLs are supplied by the media player integration.
- Commands sent to a grouped player may affect its group, according to the integration's behavior.
- Radio, podcasts, audiobooks, playlist editing, queue management, an equalizer and audio analysis are not included.
- Playlist playback is covered by simulated browser checks; end-to-end playback in a live Home Assistant dashboard remains pending. Live read-only checks confirmed the installed integration returns playlist names, URIs and artwork.

---

## Documentation

- [Development, architecture and validation](docs/development.md)
- [Branding sources and regeneration](source/README.md)
- [Roadmap](ROADMAP.md)
- [Changelog](CHANGELOG.md)

---

## License

Released under the [MIT License](LICENSE).

---

<div align="center">

This project is part of the **iSSU Open Homelab ecosystem**.

<a href="https://github.com/issu-lab/Open-Homelab">
  <img src="https://raw.githubusercontent.com/issu-lab/vinylmatrix-card/main/assets/issu-open-homelab-badge.png"
       alt="Explore iSSU Open Homelab"
       width="480">
</a>

</div>
