# BrainGrid — Arc/Raycast Redesign (partial)

## What's been redesigned ✅

**Design system foundation** (applies globally — every page gets the new colors/fonts/glass automatically):
- `src/index.css` — new design tokens, Arc/Raycast aesthetic, coral primary, Instrument Serif + Geist fonts, aurora backdrops, glass utilities, spring motion
- `tailwind.config.ts` — exposes new color palette (`sun`, `rose`, `border-strong`, etc.) and font families
- `src/App.tsx` — new shell with fixed aurora + grain backdrop behind everything
- `src/contexts/ThemeContext.tsx` — light/dark toggle with system preference detection

**Components**:
- `src/components/AppSidebar.tsx` — new sidebar with gradient upload CTA, left-edge active indicators, keyboard shortcut hints, "Upgrade to Pro" card
- `src/components/DashboardHeader.tsx` — command-palette style search, theme toggle, profile dropdown
- `src/components/StatCard.tsx` — editorial stat card with serif numerics and gradient icon
- `src/components/QuickActions.tsx` — 6-tile action grid with hover arrows
- `src/components/StudyProgress.tsx` — animated progress bars with shimmer
- `src/components/ActivityFeed.tsx` — color-coded activity list
- `src/components/AIChat.tsx` — dashboard chat widget with suggestions

**Pages** (3 of 10):
- `src/pages/Index.tsx` — dashboard with editorial hero
- `src/pages/Auth.tsx` — split layout, hero left, form right
- `src/pages/Tutor.tsx` — full-height chat experience

## What's still the original design ⚠️

These pages still work and now automatically use the new colors/fonts/glass via the design tokens — but their layouts haven't been rethought yet:

- `src/pages/Notes.tsx`
- `src/pages/Flashcards.tsx`
- `src/pages/Quizzes.tsx`
- `src/pages/Planner.tsx`
- `src/pages/Uploads.tsx`
- `src/pages/Insights.tsx`
- `src/pages/Settings.tsx`
- `src/pages/NotFound.tsx`
- `src/components/JarvisProcessing.tsx`

They will look different from before (coral instead of blue, serif accents available, new glass) because they inherit the design tokens — but they use the old layouts and many old utility classes like `glass-panel`, `gradient-mesh`, `dot-pattern`, `shadow-glow-primary` that **no longer exist in the new CSS**. Expect broken styles on those pages until they're updated.

## Migration map (old → new class names)

If you want to hand-patch remaining pages quickly, find-and-replace:

| Old | New |
|---|---|
| `glass-panel` | `glass-card` |
| `glass-panel-hover` | `glass-interactive` |
| `gradient-mesh` | `bg-aurora` |
| `dot-pattern` | `bg-dots` |
| `shadow-elevated` | `shadow-hover` |
| `shadow-card` | `shadow-soft` |
| `animate-pulse-slow` | `animate-pulse-soft` |
| `transition-smooth` | still works |

For the next conversation, paste this as your opening prompt:

> Continue the BrainGrid Arc/Raycast redesign. Design system (index.css, tailwind config), App shell, sidebar, header, and dashboard components are done. Dashboard, Auth, and Tutor pages are done. Redesign these remaining pages in the same aesthetic: Notes, Flashcards, Quizzes, Planner, Uploads, Insights, Settings, NotFound. Use glass-card, gradient-hero/primary/secondary/accent/sun, font-display (Instrument Serif for italic accents), inner-highlight, aurora/blob backdrops. Reference the existing redesigned pages for patterns.

## Fonts

Loaded via Google Fonts in `index.css`:
- **Instrument Serif** (400, italic 400) — display font for headings and italic accents
- **Geist** (300-800) — body font
- **Geist Mono** (400-600) — numbers, labels, kbd

Usage:
```tsx
<h1 className="font-display italic">Elegant heading</h1>
<p className="font-sans">Body copy</p>
<span className="font-mono text-[10px] uppercase tracking-wider">Label</span>
```

## Color tokens (all HSL via CSS variables)

- `primary` — coral-orange `#FF6B4A`
- `secondary` — electric violet `#7C6BFF`
- `accent` — mint `#22C59E`
- `sun` — warm yellow `#F5B100`
- `rose` — pink `#EB6F9E`

Gradients: `gradient-primary`, `gradient-secondary`, `gradient-accent`, `gradient-sun`, `gradient-warm`, `gradient-hero`

## Running locally

Unchanged from before:
```bash
bun install    # or npm/pnpm install
bun run dev
```
