# 🚆 IndusTrack AI — Railway Traffic Control System

An AI-powered train traffic control system for **Indian Railways**, designed for real-time scheduling, conflict-free routing, and adaptive traffic management. Built to improve railway throughput and reduce delays through AI-driven optimization.

## ✨ Overview

Railway traffic congestion and delays affect operational efficiency across the network. This project tackles that problem with a smart traffic management system featuring:

- **Real-time scheduling** of trains across the network
- **Conflict-free routing** to prevent collisions and bottlenecks
- **Adaptive traffic control** that responds to live conditions
- **Predictive analytics** for proactive decision-making

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS + `tailwindcss-animate` |
| UI Components | shadcn/ui (Radix UI primitives) |
| Routing | React Router DOM |
| Forms | React Hook Form + Zod |
| Data Fetching | TanStack Query (React Query) |
| Charts | Recharts |
| Icons | Lucide React |
| Linting | ESLint + typescript-eslint |

## 🎨 Design System

The project ships with a custom railway-themed design system defined in `tailwind.config.ts`, including dedicated color tokens for:

- **Signals** — `signal-red`, `signal-amber`, `signal-green`
- **Railway branding** — `railway-blue`, `railway-blue-dark`, `railway-orange`
- **Train types** — `train-express`, `train-freight`, `train-passenger`
- **System status** — `status-normal`, `status-warning`, `status-critical`, `status-maintenance`
- **Control panel UI** — `control-panel-bg`, `control-panel-border`, `track-line`
- **AI elements** — `ai-primary`, `ai-secondary`
- **Weather conditions** — `weather-clear`, `weather-rain`, `weather-fog`

Custom animations include `train-move`, `data-flow`, and `glow` — used for live train movement, data pipeline visualizations, and AI-active states on the dashboard.

## 📂 Project Structure

```
.
├── public/              # Static assets
├── src/                 # Application source code
├── index.html           # App entry HTML
├── vite.config.ts       # Vite configuration
├── tailwind.config.ts   # Tailwind + design tokens
├── components.json      # shadcn/ui configuration
├── tsconfig*.json       # TypeScript configuration
└── package.json         # Dependencies & scripts
```

## 🚀 Getting Started

### Prerequisites
- Node.js (LTS recommended) and npm, or [Bun](https://bun.sh/) (a `bun.lockb` is present in the repo)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd indus-track-ai

# Install dependencies
npm install
# or
bun install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:8080` (configured in `vite.config.ts`).

### Build

```bash
# Production build
npm run build

# Development-mode build
npm run build:dev
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## 📦 Available Scripts

| Script | Description |
|---|---|
| `dev` | Start the Vite development server |
| `build` | Create a production build |
| `build:dev` | Create a development-mode build |
| `lint` | Run ESLint across the project |
| `preview` | Preview the production build locally |

## 🧩 Path Aliases

The project uses the `@/*` alias mapped to `./src/*`, configured in both `tsconfig.json` and `vite.config.ts`, so imports can be written as:

```ts
import { Button } from "@/components/ui/button";
```

## 📝 Notes

This project was scaffolded with **Lovable** (`lovable-tagger` is included as a dev dependency for component tagging in development mode).

## 📄 License

Add your license of choice here.
