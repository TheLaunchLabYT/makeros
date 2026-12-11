# Shared components & hooks (T1 contract)

Import UI from `@/ui` (alias for `src/ui`). Everything is controlled and typed; see `#/__kit` for a live preview.

## Pages & layout
- `<Page title? subtitle? actions? width="narrow|wide|full">` scroll container with serif title. `wide` default (max-w 6xl). Use it as your page root unless you need a custom full-bleed layout (then make your root `h-full min-h-0`).
- `<PageHeader title subtitle? actions?>` the title block on its own.
- `<SplitPane left right leftWidth={280} collapsible>` two panes filling parent height; left pane collapses.
- `<Scroller axis="y|x" hideScrollbar>` scroll container with contained overscroll.
- Pages never render their own global nav. The shell provides sidebar, top bar, mini-player, toasts.
- **Height:** `<main>` is a flex child; your page root is inside a `h-full` wrapper. Multi-pane apps use `h-full min-h-0`.

## Controls
- `<Button variant="primary|secondary|ghost|danger" size="sm|md|lg" icon? loading?>`
- `<IconButton label icon active? size?>`: `label` required (aria-label + title).
- `<Input icon?>`, `<TextArea rows?>`: standard HTML props.
- `<Toggle checked onChange label>`: `label` required.
- `<Slider value min max step onChange label>`
- `<Select value options={[{value,label}]} onChange label>`: native select.
- `<Tabs items={[{value,label}]} value onChange>`
- `<Menu trigger={({open,toggle}) => node} items={[{label,icon?,onSelect,danger?}] } align up>`
- `<Modal open onClose title? width="sm|md|lg|xl">`: portal, Esc/backdrop close, focus restore.
- `<Tooltip label side>`: pointer/focus hint only; never the sole carrier of info (touch).

## Display
- `<Card interactive? padding="none|sm|md|lg">`: pass `onClick` for a keyboard-accessible clickable card.
- `<Badge tone="neutral|accent|success|warning|danger|info">`
- `<ProgressBar value(0-100) tone label>`
- `<Avatar name size src?>`, `<EmptyState icon? title description? action?>`
- `<SimulatedTag />`: small "Simulated" chip. **Mandatory next to any faked control group.**
- `cn(...)` class joiner.

## Clawd
`import { ClawdSlot } from '@/clawd/ClawdSlot'`: `<ClawdSlot state? anchor="corner|inline" size?>`
States: `idle|thinking|working|celebrating|sleeping|reading|inspecting|music|holding-spool`. Currently an invisible placeholder; T6 replaces the implementation with the same props. Never import sprites.

## Hooks & stores (zustand)
| Hook | Import | Shape |
|---|---|---|
| `usePrefs()` | `@/store/prefs` | `{ theme, accent (#hex), sidebarCollapsed, clawdEnabled, home: { widgets: {id, visible}[] }, set(patch), setHomeWidgets(list) }`, persisted to localStorage (`makeros.prefs`). Changing `accent` updates the `--accent-rgb` CSS var live (applied on load too). Use selectors: `usePrefs(s => s.home.widgets)`. |
| `useNotify()` | `@/store/notify` | `.push({ title, body?, tone?, ttl? })` → toast id; `.dismiss(id)` |
| `useMedia()` | `@/store/media` | `{ track, playing, position(s), mode: 'compact'|'fullscreen', volume, setTrack, play, pause, toggle, seek, setMode, setVolume, tick(dt) }`. **T5 owns playback logic** (timer calling `tick`). Shell mini-player and fullscreen overlay read it. |
| `useNav()` | `@/router/useNav` | `{ pathname, current, sections, items, go(path, state?), back(), isActive(path) }` |
| `useClawd()` | `@/store/clawd` | `{ bubble, say(msg) }` (T6 fills) |
| system | `@/system` | `useClock()`, `useBattery()`, `useWifi()`, `useVolume()`; adapters in `system/types.ts`, mock in `system/mock`. All OS access goes through these. |

Mock fixtures: `@/mock/shared` exports `user`, `projects`, `files`. Page-specific data goes in your own `mock/` folder.

## Routing contract
Each page folder has `Page.tsx` (default export) and `routes.ts` exporting `routes: RouteDef[]` (`{ path, Component: lazy(...) }`). `src/router/routes.tsx` imports every folder's `routes.ts`. Replace the placeholder `Page.tsx` and add your sub-routes (lazy) in your `routes.ts`. Do not edit `router/`. Receive params with `useParams()`.

## Shell contract
- Shell renders `<Outlet/>` in a 250ms `PageTransition`, a global mini-player (`useMedia`), toast layer, fullscreen toggle (F11 / top bar button), command search, shortcuts: **Ctrl+K** search, **Ctrl+B** sidebar, **F11** fullscreen, **Esc** (exits media fullscreen, closes drawer; Modal/search close themselves).
- Fullscreen player: when `useMedia().mode === 'fullscreen'`, the shell lazy-renders `src/pages/media/spotify/FullscreenPlayer.tsx` (default export, T5-owned) over everything.
- Touch: <900px the sidebar is a drawer; swipe from the left edge opens it, swipe left closes it.
- Nav model: `src/router/nav.config.ts`.

## Rules recap
Use only `src/ui` + tokens; no hardcoded hex outside your own app identity; every simulated control group gets `<SimulatedTag/>`; keep DOM light; test at 1366x768, 1920x1080, 800px wide.
