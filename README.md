# DraftClinic

A curated library of AI prompts and productivity tools for studying, writing, coding, and getting things done.

## Tech Stack

| Layer | Tool |
|-------|------|
| Framework | [Astro 7](https://astro.build) (static site generation) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Interactive islands | React 19 (SearchBar, CopyButton, ThemeToggle) |
| Search | [Fuse.js](https://www.fusejs.io) (client-side fuzzy search) |
| Content | Astro Content Collections with glob loader |
| Hosting | [Vercel](https://vercel.com) (auto-deploy on push) |
| Package manager | pnpm |

## Prerequisites

- **Node.js** >= 22.12.0
- **pnpm** (install via `npm install -g pnpm` or `corepack enable`)

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server (http://localhost:4321)
pnpm dev

# Build for production
pnpm build

# Preview production build locally
pnpm preview
```

## Project Structure

```
draftclinic/
├── public/              Static assets (favicon, robots.txt)
├── src/
│   ├── components/      Astro + React components
│   ├── content/
│   │   └── prompts/     Markdown prompt files (one per prompt)
│   ├── content.config.ts  Collection schema definition
│   ├── data/
│   │   └── categories.ts  Category definitions
│   ├── images/          Optimized images (processed by Astro)
│   ├── layouts/         Shared HTML layout (Base.astro)
│   ├── pages/
│   │   ├── index.astro           Homepage
│   │   ├── privacy.astro         Privacy policy
│   │   ├── category/[category].astro  Category listing
│   │   └── prompts/
│   │       ├── index.astro       All prompts listing
│   │       └── [slug].astro      Individual prompt page
│   └── styles/          Global CSS + theme variables
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Adding a New Prompt

1. Create a markdown file in `src/content/prompts/` with a kebab-case filename:

```bash
touch src/content/prompts/my-new-prompt.md
```

2. Add the required frontmatter and prompt body:

```markdown
---
title: "My New Prompt"
category: "studying"
tags: ["learning", "example"]
description: "A short description shown on cards and in search results"
model: "any"
---

Your full prompt text goes here. Use markdown formatting as needed.
```

### Frontmatter Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | Yes | Display name of the prompt |
| `category` | string | Yes | Must match a slug in `src/data/categories.ts` |
| `tags` | string[] | Yes | Array of tags for filtering/search |
| `description` | string | Yes | Short summary (shown on cards) |
| `model` | string | No | Target AI model (defaults to `"any"`) |

### Available Categories

| Slug | Name | Color |
|------|------|-------|
| `studying` | Studying | Blue |
| `writing` | Writing | Green |
| `coding` | Coding | Purple |
| `productivity` | Productivity | Amber |

## Adding a New Category

1. Open `src/data/categories.ts`
2. Add a new entry to the `categories` array:

```typescript
{
  slug: 'research',
  name: 'Research',
  description: 'Find and synthesize information effectively',
  color: '#E06C75',
},
```

3. The category page at `/category/research` will be generated automatically (dynamic route).
4. You can now use `category: "research"` in prompt frontmatter.

## Adding Images

Place images in `src/images/`. Astro will optimize them at build time (resizing, format conversion via Sharp). Reference them in components using Astro's `<Image>` component:

```astro
---
import { Image } from 'astro:assets';
import myImage from '../images/my-image.jpg';
---
<Image src={myImage} alt="Description" />
```

For static assets that should NOT be processed (e.g., already-optimized icons), place them in `public/`.

## Deployment

The site auto-deploys to Vercel on every push to the main branch. No manual steps needed.

To deploy manually:

```bash
pnpm build   # Output goes to dist/
```

Upload the `dist/` folder to any static hosting provider.

## Branding

### Typography
- **Primary font**: [Inter](https://fonts.google.com/specimen/Inter) (400, 500, 600, 700)

### Color Palette

Warm, earthy design language with light/dark mode support.

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--color-bg` | `#FAF7F2` | `#1A1714` | Page background |
| `--color-bg-card` | `#FFFFFF` | `#252220` | Card surfaces |
| `--color-accent` | `#C96442` | `#DA7756` | Primary accent (terracotta) |
| `--color-text` | `#1A1714` | `#E8E2DC` | Primary text |

Theme respects system preference by default; user choice is persisted in `localStorage`.
