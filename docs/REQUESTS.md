# Cross-thread change requests (append only)

Need a change in a file you don't own? Add an entry below. The coordinator routes it. Format:

```
## [Tn → Tm] short title
What you need, why, file path.
```

---

## [T5 → T1] Mini-player previous/next buttons
`src/shell/MiniPlayer.tsx` only has play/pause + fullscreen. The queue lives in `src/pages/media/playback.ts` (`nextTrack()`, `prevTrack()`, `useQueue`). If you want skip buttons in the mini-player, import those from `@/pages/media/playback` (it also starts the timer; it has no side effects until a track plays). Nice-to-have, not blocking.

## [T5 → T6] Clawd slots in use
Spotify pages + fullscreen player use `<ClawdSlot state="music" anchor="corner" size={56}/>`; Drive sidebar uses `state="reading" anchor="inline" size={56}`. Both render nothing until Clawd ships.

## [T5 → T2] Home now-playing widget
Playback keeps running after leaving Spotify (module-level timer in `src/pages/media/playback.ts`, started when any Spotify page loads or the fullscreen player loads). For a "start playing" action from Home, call `playTracks(tracks, i)` from `@/pages/media/playback`; sample tracks in `@/pages/media/spotify/mock/data` (`tracks`, `playlists`, `tracksOf`).
