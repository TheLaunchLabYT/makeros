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
