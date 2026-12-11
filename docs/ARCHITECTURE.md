# MakerOS — Architecture & Thread Instructions (v1)

Status: scaffold delivered by T1 (see COMPONENTS.md, TOKENS.md). The repo was empty, so this was greenfield.
Rules for ALL threads: Claude Sonnet 5.5, Medium effort max. Frontend only, mock data only, simulated features labelled "Simulated". No backend, auth, APIs, MQTT, DB.

## 1. Stack
React 18 + TypeScript + Vite + Tailwind CSS + react-router (HashRouter, works from file:// and kiosk) + zustand (tiny store, persisted to localStorage). No UI kit, no animation lib (CSS transitions only), icons via lucide-react (tree-shaken). Fonts self-hosted (Inter-like sans + a serif for greetings; no network at runtime). Lazy-load every page with React.lazy for the Yoga 11e. Shell is a pure SPA, later wrappable in Electron/Tauri/cage-kiosk Chromium; all OS access goes through `src/system/` adapter interfaces whose only implementation now is mock.

## 2. Folder structure
```
makeros/
  index.html, vite.config.ts, tailwind.config.ts, tsconfig.json
  src/
    main.tsx, App.tsx                      [T1]
    shell/        Shell, Sidebar, TopBar, StatusArea, PageTransition, Fullscreen, CommandSearch   [T1]
    router/       routes.tsx, nav.config.ts                                                       [T1]
    design/       tokens.css, tailwind.preset.ts, fonts/                                          [T1]
    ui/           Button, IconButton, Card, Input, TextArea, Toggle, Slider, Select, Tabs, Badge, Modal, Menu, Tooltip, ProgressBar, Avatar, EmptyState, SimulatedTag, Page, PageHeader, SplitPane, Scroller   [T1]
    store/        prefs.ts (theme, accent, widgets, sidebar), media.ts (shared playback), notify.ts, clawd.ts   [T1 creates stubs; T6 fills prefs/clawd logic]
    system/       types.ts + mock/ (clock, battery, wifi, volume)                                  [T1]
    mock/         shared fixtures: user, projects, files    [T1 seeds; each thread adds own file in own folder]
    clawd/        Clawd.tsx, sprites, states, bubble, ClawdSlot                                    [T6]
    pages/
      home/       [T2]      quill/ [T2]
      maker/      library/ + printer/ [T3]
      dev/        development/ + assistant/ [T4]
      media/      spotify/ youtube/ netflix/ drive/ [T5]
      settings/   [T6]
  docs/ (ARCHITECTURE.md, COMPONENTS.md, TOKENS.md)       [T1 writes, all read]
```

## 3. Routes (HashRouter)
`/` Home · `/dev` Development · `/dev/session/:id` · `/assistant` · `/assistant/:convId` · `/library` · `/library/model/:id` · `/printer` · `/spotify` (+`/album/:id`, `/playlist/:id`, `/search`, `/library`) · `/youtube` (+`/watch/:id`, `/search`, `/history`) · `/netflix` (+`/title/:id`, `/watch/:id`) · `/quill` · `/drive` (+`/folder/:id`, `/recent`, `/shared`) · `/settings/:section?`
Each page folder exports a default `Page` component and a `routes.ts` array that T1's router imports (T1 provides placeholder pages until delivered).

## 4. Design tokens (tokens.css, T1 owns)
Colors: bg #171717, sidebar #202020, surface-2 #292929, surface-3 #303030, text #E8E4DF, text-2 #99958F, border #383838, accent #D97757 (accent is a CSS var so Settings can change it). Hover = surface-2, selected = surface-3. Status: success #6BAF7B, warning #D9A441, danger #D4604F, info #6C9BD2.
Radius: 8 / 10 / 12 px (sm/md/lg), pill for toggles. Spacing: 4px scale (Tailwind default). Motion: 150ms hover, 200ms state, 250ms page; ease-out; honour prefers-reduced-motion. Shadow: one subtle `shadow-pop` for menus/modals only. Type: sans UI 13–14px base, serif for greetings and page titles, weights 400/500 only. Touch targets ≥ 40px. No gradients/glass/glow. Per-app identity colors only inside own pages (Quill purple identity, Spotify green accents, Netflix red accents) while keeping chrome tokens.
Reference notes from screenshots: sidebar with New/Search then nav, pinned list with small section labels (11–12px muted), user chip + update row at the bottom; Home = centred serif greeting with spark mark, wide rounded input with `+` and mic, model chip row below, "Recent" tiles under it; Projects = two-column list rows with icon, name, muted date, pin button, dismissible banner; Artifacts = tabs (All/Yours/Shared), tile row, 3-col thumbnail grid with caption + muted time; Settings = modal with left nav + search, content with section headings, progress bars, toggles, pill buttons.

## 5. Shared component contracts (T1 publishes in docs/COMPONENTS.md before others start)
- `<Page title? subtitle? actions? width="narrow|wide|full">` standard scroll container + serif title.
- `<SplitPane left right leftWidth collapsible>` for multi-pane apps.
- `<Card interactive? padding>`, `<Button variant="primary|secondary|ghost|danger" size icon loading>`, `<IconButton label icon>` (label required for a11y), `<Toggle checked onChange>`, `<Slider value min max onChange>`, `<Tabs items value onChange>`, `<Modal open onClose>`, `<Menu trigger items>`, `<ProgressBar value tone>`, `<Badge tone>`, `<SimulatedTag>` (small "Simulated" chip, mandatory next to any faked control group).
- `<ClawdSlot state? anchor="corner|inline" size>` — T1 ships an empty placeholder; T6 replaces implementation, same props. Pages only ever use ClawdSlot with a state prop: `idle|thinking|working|celebrating|sleeping|reading|inspecting|music|holding-spool`.
- Hooks: `usePrefs()`, `useNotify().push({title, body})`, `useMedia()` (shared now-playing state: track, playing, position, mode `compact|fullscreen`; Spotify owns logic, shell mini-player reads it), `useNav()`.
- Shell contract: Shell renders `<Outlet/>`, global mini-player slot (reads useMedia), toast layer, fullscreen toggle (F11 / button), Esc handling, keyboard shortcuts (Ctrl+K search, Ctrl+B sidebar). Pages never render their own global nav.
- Fixture rule: each page imports mock data only from its own `mock/` subfolder or `src/mock/shared`.

## 6. File ownership
| Thread | Owns (may edit) | Must NOT edit |
|---|---|---|
| T1 Shell | everything outside `pages/`, `clawd/`; shell, router, design, ui, store scaffolding, system, docs | page folders (except placeholders) |
| T2 Home+Quill | `src/pages/home/**`, `src/pages/quill/**` | anything else |
| T3 Maker | `src/pages/maker/**` | anything else |
| T4 AI+Dev | `src/pages/dev/**` | anything else |
| T5 Media+Cloud | `src/pages/media/**` | anything else (reads `useMedia`) |
| T6 Settings+Clawd | `src/pages/settings/**`, `src/clawd/**`, logic inside `store/prefs.ts` & `store/clawd.ts` | shell, ui, other pages |
Needs a change in a file you don't own? Write it in `docs/REQUESTS.md` (append only) and the coordinator routes it. Do not invent substitutes for missing shared components.

## 7. Dependency graph / order
```
T1 (scaffold + tokens + ui + shell + placeholders + docs)   ← phase 0, blocks all
  ├─> T2, T3, T4, T5   (parallel, phase 1)
  └─> T6 clawd/ + settings (parallel, phase 1; Clawd sprites first so others can slot him in)
Phase 2: T6 accessibility + polish pass over all pages; coordinator integration review.
```
Branches: `t1-shell` merges first; others branch from it as `t2-home-quill`, etc. One PR per thread, rebased on main.

## 8. Thread instructions
Common preamble for every thread: Project is MakerOS, a custom full-screen desktop shell for a touchscreen ThinkPad Yoga 11e (small screen ~1366x768, older CPU): keep DOM light, avoid heavy blur/shadows/large images, use CSS transitions. Visual language mimics Claude Desktop (dark, calm, rounded, serif headings) without copying branding. Use ONLY `src/ui` components and tokens; no hardcoded hex values except per-app identity inside your own folder. Everything is mock; label simulated controls. Not intrusive: Clawd appears via ClawdSlot only. Read docs/COMPONENTS.md and docs/TOKENS.md first. Test: `tsc --noEmit`, `vite build`, manual check at 1366x768, 1920x1080 and a 800px-wide touch layout; keyboard-reachable controls; no console errors. Done = pages routed, build green, PR opened with screenshots, `docs/REQUESTS.md` entries listed.

**T1 Desktop Shell.** Scaffold Vite/React/TS/Tailwind, publish tokens, ui kit, docs first (commit to main within first step so others can start). Build Shell: collapsible sidebar with sections HOME / WORKSPACE (Development, Assistant) / MAKER (Model Library, Printer Lab) / MEDIA (Spotify, YouTube, Netflix) / PERSONAL (Quill, Google Drive) / SYSTEM (Settings); bottom status area (clock, wifi, volume, battery from mock `system/`); route table with lazy placeholders per page; page transition 250ms; fullscreen toggle; global mini-player slot; toast layer; touch: large hit areas, swipe-from-left to open sidebar, no hover-only UI. Owns ClawdSlot placeholder. Complete when every route renders a placeholder inside the shell and ui components have a `/__kit` preview route.

**T2 Home + Quill.** Home: centred serif greeting + date, AI input (mock submit navigates to /assistant with the prompt), quick launcher, widgets: printer status, Claude Code sessions, recent projects, Spotify now-playing (reads useMedia), system status, recent files. Widget layout is data driven from `usePrefs().home.widgets` (order/visibility) with a simple edit mode (up/down or drag). Quill: placeholder landing with its OWN identity (own palette, typography, short description of future role, subtle cross-fade/tint transition into it); no Quill functionality, do not touch or copy the real Quill repo; include a clear "Coming to MakerOS" note.

**T3 Maker.** Model Library: search, category chips, discover grid, Saved, Local, Collections, model detail page (print info: material, time, weight, supports, plate), Download/Print placeholder buttons marked simulated; 3D previews as lightweight CSS/SVG isometric placeholders (no WebGL). Printer Lab (Bambu Lab X2D, simulated): webcam placeholder is the largest element, current print preview, progress/ETA, nozzle and bed temps, AMS slots with filament, pause/resume/stop that mutate local simulated state (and tick progress with a timer), queue, history. Clawd: holds spool in Printer Lab, inspects mini print in Library (ClawdSlot only).

**T4 AI + Development.** Development: Claude Code sessions list with status (running/waiting/done), project explorer tree, terminal preview (static scripted text with typing effect optional), recent projects, code activity (simple, no charts), new-session form, ChatGPT workspace entry (clearly mock). Assistant: conversation sidebar, new conversation, messages, input with attachment UI, model selector (mock list), tool-activity blocks, project-context chip; scripted mock replies with streaming-like reveal; ClawdSlot state `thinking` while a reply is generating. Layout reference: Claude Desktop workspace multi-pane, not a dashboard.

**T5 Media + Cloud.** Spotify: Home, Search, Library, Playlists, Album page, now-playing; implement mini-player (compact) and fullscreen mode (art left, info + synced lyrics right with current/previous/upcoming, timeline, controls, volume, exit). Owns playback simulation in `useMedia` implementation (shared interface from T1; timer-driven, no audio). Lyric component takes `lines: {t, text, words?: {t, text}[]}[]` so word/syllable highlighting is a later drop-in; render line-level now. YouTube: home grid, search, watch layout with fake player, history, sidebar. Netflix: hero, rows, cards, detail page, player layout. Drive: folder nav + breadcrumbs, grid/list toggle, search, preview pane, recent, shared, upload/download placeholders. Clawd: headphones in Spotify, book in Drive (ClawdSlot).

**T6 Settings + Clawd.** Clawd: original pixel-art crab (own identity, not Anthropic assets), canvas/CSS sprite sheets, states idle/thinking/working/celebrating/sleeping/reading/inspecting/music/holding-spool, click opens a small speech bubble, optional "wander" along a page edge, rarely animated, hidden via setting; respect reduced-motion; implement `ClawdSlot` with the T1 props. Settings: modal-like two-pane layout with search; sections Appearance, Theme, Accent colour (updates CSS var live), Homepage customisation (widget order/visibility), Accounts (mock), AI prefs, Printer prefs, Media prefs, System, Notifications, About; all persisted to localStorage via prefs store. Phase 2: accessibility review of all pages (contrast, focus order, labels, touch sizes), file findings to REQUESTS.md or fix in your own files.
