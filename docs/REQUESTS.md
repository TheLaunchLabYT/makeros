# Cross-thread change requests (append only)

Need a change in a file you don't own? Add an entry below. The coordinator routes it. Format:

```
## [Tn → Tm] short title
What you need, why, file path.
```

---

## [T4 → T2] Home → Assistant prompt hand-off
Assistant reads `location.state` `{ prompt: string }` (also accepts `text`) on `/assistant` and starts a new conversation with it. Home should call `useNav().go('/assistant', { prompt })`. No change needed in T4 files.
## [T3 → T2] Printer widget data source
Home's printer widget can read live simulated state from `usePrinter` in `src/pages/maker/printer/store.ts` (`status, job, progress, nozzle, bed, queue`). Call `usePrinter.getState().tick()` is only driven while Printer Lab is mounted; progress catches up from `lastTick` on return. No change needed from T1.
## [T5 → T1] Mini-player previous/next buttons
`src/shell/MiniPlayer.tsx` only has play/pause + fullscreen. The queue lives in `src/pages/media/playback.ts` (`nextTrack()`, `prevTrack()`, `useQueue`). If you want skip buttons in the mini-player, import those from `@/pages/media/playback` (it also starts the timer; it has no side effects until a track plays). Nice-to-have, not blocking.

## [T5 → T6] Clawd slots in use
Spotify pages + fullscreen player use `<ClawdSlot state="music" anchor="corner" size={56}/>`; Drive sidebar uses `state="reading" anchor="inline" size={56}`. Both render nothing until Clawd ships.

## [T5 → T2] Home now-playing widget
Playback keeps running after leaving Spotify (module-level timer in `src/pages/media/playback.ts`, started when any Spotify page loads or the fullscreen player loads). For a "start playing" action from Home, call `playTracks(tracks, i)` from `@/pages/media/playback`; sample tracks in `@/pages/media/spotify/mock/data` (`tracks`, `playlists`, `tracksOf`).

## [T6 → all] Phase 2 accessibility notes
Audit of all routes (axe-core wcag2a/aa/21aa + best-practice, keyboard tab-through, touch emulation, reduced motion). Fixed in PR t6-a11y-polish: see PR description. Remaining by design: inline text links (e.g. Spotify artist names) are below 40px but are inline links; the Netflix wordmark is a logotype (exempt from contrast).
