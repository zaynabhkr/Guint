# Guint

A practical guide for international students in Idaho: a transit-style map of everyday essentials (phone, bank, SSN, housing, Idaho ID, health insurance, taxes) and a personal CPT / OPT / STEM OPT timeline. No accounts and no server: everything a student enters stays on their device.

## Stack

React + TypeScript + Vite, CSS Modules with design tokens, React Router (hash routing for GitHub Pages).

## Run

```bash
npm install
npm run dev
```

Design system preview: open the app, go to **About → Design system preview** (`/#/styleguide`).

## Structure

```
src/
  styles/tokens.css    design tokens (colors, type, spacing, shape)
  styles/global.css    base element styles
  data/lines.ts        the three transit lines
  components/          Button, Card, LineBadge, StopDot, TabBar, PageHeader
  layouts/AppLayout    page area + bottom tab bar
  pages/               one file per route
```
