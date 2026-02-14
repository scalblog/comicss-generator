# Comic CSS Generator

A web app to create your own web development conspiracy comics. Pick characters, choose a scenario, and generate shareable comic panels.

**Live demo:** [comicss-generator.vercel.app](https://comicss-generator.vercel.app)

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/) with React Compiler
- [TypeScript](https://www.typescriptlang.org/)
- [Sass](https://sass-lang.com/) for component styling
- Fonts: **Bangers** & **Patrick Hand** via `next/font`

## Project Structure

```
src/
├── app/                  # Next.js App Router pages & global styles
├── components/
│   ├── Footer/           # Site footer
│   ├── GenerateBtn/      # Comic generation button
│   ├── Header/           # Site header
│   ├── Selector/         # Individual selector input
│   ├── SelectorCard/     # Selector card wrapper
│   └── SelectorsContainer/ # Selector group layout
└── data/
    └── conspiracy-data.json  # Comic scenarios & characters
```

## Getting Started

### Prerequisites

- Node.js 18.17+

### Install & Run

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Other Scripts

| Command          | Description               |
| ---------------- | ------------------------- |
| `npm run build`  | Production build          |
| `npm run start`  | Start production server   |
| `npm run lint`   | Run ESLint                |
| `npm run lint:fix` | Run ESLint with auto-fix |

## Deployment

Deployed on [Vercel](https://vercel.com). Push to `main` to trigger a new deployment.
