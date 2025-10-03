# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15.5.4 blog application using React 19, TypeScript, and the App Router architecture. The project uses Biome for linting and formatting instead of ESLint/Prettier, and is configured to use Turbopack for faster builds.

## Development Commands

```bash
# Development server with Turbopack (fast refresh)
npm run dev

# Production build with Turbopack
npm run build

# Start production server
npm start

# Lint code with Biome
npm run lint

# Format code with Biome (auto-fix)
npm run format
```

## Architecture

**Framework**: Next.js 15 App Router
- All pages and layouts live in `src/app/`
- Uses file-based routing with the App Router conventions
- Server Components by default (use `'use client'` directive for client components)

**TypeScript Configuration**:
- Path alias `@/*` maps to `./src/*`
- Strict mode enabled
- Target: ES2017

**Styling**:
- CSS Modules for component-scoped styles (e.g., `page.module.css`)
- Global styles in `src/app/globals.css`
- Uses Geist Sans and Geist Mono fonts via `next/font/google`

**Tooling**:
- **Biome** (not ESLint/Prettier): Use `npm run lint` and `npm run format`
- Biome config enables Next.js and React recommended rules
- Auto-organizes imports on save
- 2-space indentation

**Directory Structure**:
- `src/app/` - Next.js App Router pages, layouts, and route handlers
- `public/` - Static assets (SVGs, images)
- TypeScript configuration enforces `@/*` import paths for src files

## Key Notes

- Development server runs on http://localhost:3000
- Hot reload enabled via Turbopack
- Metadata is defined in layout.tsx using Next.js Metadata API
- All new code should follow Biome's recommended rules for Next.js and React
