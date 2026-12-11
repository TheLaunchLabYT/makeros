# Design tokens

Source of truth: `src/design/tokens.css` (CSS variables) + `src/design/tailwind.preset.ts` (Tailwind mapping). **No hardcoded hex** in pages, except per-app identity colours inside that app's own folder (Quill, Spotify, Netflix).

## Colour (Tailwind class → value)
| Token | Class examples | Value | Use |
|---|---|---|---|
| bg | `bg-bg` | #171717 | app background |
| sidebar | `bg-sidebar` | #202020 | sidebar, cards, panels |
| surface-2 | `bg-surface-2` | #292929 | hover, inputs, menus |
| surface-3 | `bg-surface-3` | #303030 | selected, tracks, chips |
| text | `text-text` | #E8E4DF | primary text |
| text-2 | `text-text-2` | #99958F | secondary/muted text |
| border | `border-border` | #383838 | all borders |
| accent | `bg-accent text-accent bg-accent/15` | #D97757 | runtime-changeable (`--accent-rgb`), supports `/opacity` |
| success / warning / danger / info | `text-success bg-danger/15` | #6BAF7B / #D9A441 / #D4604F / #6C9BD2 | status |

Hover = `hover:bg-surface-2`. Selected = `bg-surface-3`. Primary buttons use dark text on accent (`#171717`).
In raw CSS use `var(--accent)`, `rgb(var(--accent-rgb) / 0.2)`.

## Radius
`rounded-sm` 8px, `rounded-md` 10px (buttons, inputs), `rounded-lg` 12px (cards, modals), `rounded-full` for toggles/badges.

## Spacing
Tailwind default 4px scale. Page gutters are `px-6 md:px-10`. Touch targets ≥ 40px (`h-touch w-touch min-h-touch min-w-touch` utilities exist).

## Type
- Sans (Inter Variable, self-hosted): UI, 14px base. `text-base` 14, `text-sm` 13, `text-xs` 12, `text-2xs` 11 (section labels, uppercase + `tracking-wider`).
- Serif (Source Serif 4, self-hosted): `font-serif` for greetings and page titles.
- Weights 400 and 500 only (`font-medium`). No bold.

## Motion
150ms hover (`duration-hover`), 200ms state (`duration-state`), 250ms page (`duration-page`, used by `page-enter`). Ease-out. CSS transitions only. `prefers-reduced-motion` is honoured globally. Utility classes: `page-enter`, `pop-enter`, `toast-enter`.

## Elevation
One shadow, `shadow-pop`, for menus/modals/toasts only. No gradients, glass, glow or blur (old CPU).

## Layout vars
`--sidebar-w` 248px, `--sidebar-w-collapsed` 64px, `--topbar-h` 48px. Sidebar becomes a drawer below 900px.

## Fonts
Self-hosted through `@fontsource` packages (bundled by Vite, no network at runtime) imported in `src/main.tsx`.

Live preview: run the app and open `#/__kit`.
