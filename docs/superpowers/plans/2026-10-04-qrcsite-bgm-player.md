# QRC Site BGM Player Execution Plan

**Status:** User-authorized production push
**Branch:** `codex/qrcsite-runtime-cache-bust`
**Scope:** Full-screen RPG homepage BGM player. The Bard NPC remains a later integration.

## Product decisions

- Keep the accepted dusk-town and adventurer-guild themes.
- Add one soft piano-led theme, so the first playlist has three tracks.
- Use recorded instrument samples where practical. Render complete, compressed music files offline; do not ship instrument banks or synthesize music in the browser.
- Choose a random track on entry when shuffle is enabled and attempt audible playback as the world mounts. If the browser blocks it, retry from a later user gesture outside the music controls and keep the player’s manual retry available.
- Manual track selection switches to fixed-track mode. Shuffle can be enabled again at any time.
- Persist volume, mute, playback mode, and the fixed track choice when browser storage is available.
- Keep the player in HTML outside the Phaser canvas. A later Bard interaction will call the same music-player API.
- Preview the built site locally before considering a push to `main`; `main` is connected to Baota production sync.

## Implementation phases and acceptance

### Phase 0 — Baseline and source records

- [x] Create this plan and start `codex/qrcsite-bgm` from the current `origin/main` commit.
- [x] Keep unrelated untracked workspace files untouched.
- [x] Record sample-library source, revision, license, and the rendered tracks that use it in `site-world/audio/bgm/README.md`.

**Acceptance:** all BGM work is isolated on this branch; every sample source has a checked license record.

### Phase 1 — Loopable BGM assets

- [x] Re-render the two accepted compositions with recorded recorder and classical-guitar samples.
- [x] Compose a quiet piano-led track using a separately checked, redistributable sample source.
- [x] Arrange each track as a seamless loop with musical variation, a gentle mix, and no demo-style fade-out at the loop point.
- [x] Export browser-ready MP3 assets at a practical bitrate and keep each track reasonably small; keep editable/source material outside the runtime bundle.
- [x] Add the three tracks to a typed catalog with stable IDs, titles, mood labels, and source references.

**Functional acceptance:** listen to every track through at least two loop transitions; no click, silence gap, abrupt level jump, or clipped peak; music remains quieter than project-dialog speech/text interaction.

### Phase 2 — Audio controller

- [x] Add one controller around a single `HTMLAudioElement`, independent of Phaser scene lifecycle.
- [x] Support play, pause, mute, volume, fixed track, shuffle, loop, and next-random-track operations.
- [x] Avoid immediate repeats in shuffle mode when at least two tracks are available.
- [x] Persist mute, volume, playback mode, and fixed track using a versioned local-storage key; handle storage exceptions.
- [x] Handle `play()` rejection, loading errors, and track changes without overlapping playback.

**Unit tests:** catalog IDs and URLs are valid; shuffle returns a catalog track and avoids a consecutive repeat; fixed selection survives restore; preference defaults and invalid values are safe; storage failures are harmless; rejected playback is exposed as a recoverable paused state.

### Phase 3 — Accessible player UI

- [x] Add a compact music button to the homepage HUD with clear playing/paused/muted state.
- [x] Add a playlist panel with current track, play/pause, mute, volume, fixed-track selection, and shuffle controls.
- [x] Randomly select the entry track in shuffle mode and attempt playback as the world mounts. If blocked, retry on a later user gesture outside the music controls; keep the selected track and a manual play action visible.
- [x] Keep keyboard focus in the panel while open; restore focus on close; prevent player controls from moving or interacting with the world underneath.
- [x] Fit the HUD and panel on narrow mobile viewports without covering important scene controls.

**Browser/E2E tests:** first-entry autoplay attempt and returning-user flows; first-gesture retry when autoplay is blocked; manual selection; shuffle and no-repeat behavior; mute and volume; play rejection and recovery; Escape and focus restoration; mobile viewport; closing the panel does not fire a scene/project interaction.

### Phase 4 — Build, manual review, and release gate

- [x] Run `npm run typecheck`.
- [x] Run `npm run test:unit` (25 passing).
- [x] Run `npm run test:e2e` after the default-autoplay and WASD focus changes (14 passing).
- [x] Run `npm run build` and `npm run verify:dist` (11 runtime files, three MP3 assets at 2.61 MiB total).
- [x] Run `npm run test:e2e:production` against the built root site (9 passing).
- [ ] Manually verify every track's loop transitions on desktop and mobile.
- [x] Show the local result for user review before any production push.
- [x] User reviewed the result and approved the production push.

**Release acceptance:** no missing or external runtime audio requests, no duplicate players, default playback is attempted on entry at the saved volume/mute settings, a later user gesture retries browser-blocked autoplay, cache-busting ensures visitors fetch the new runtime, clean loop transitions, correct preference restore, and all project/world controls remain usable. A push to `main` is a production action because Baota syncs that branch; the current user explicitly authorized this push.

### Later — Bard NPC integration

- [ ] Place an interactable Bard in the plaza.
- [ ] Make mouse/touch and nearby `E`/`Enter` interaction open the existing music panel or request a track through the shared controller.
- [ ] Test focus, keyboard input, and collision boundaries around the NPC.

**Out of scope for the first release:** Bard placement, dialogue, quests, and music-triggered narrative behavior.
