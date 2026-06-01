# Happy Birthday Sansyyy ❤️

A handcrafted interactive birthday experience for Sanskriti — built with React, TypeScript, Tailwind CSS, Framer Motion, and a rigged Flappy Bird game.

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Customize the letter

Replace the text in **`src/constants/letter.ts`** with your exact birthday message. Every paragraph should be separated by a blank line.

## Add photos to the memory wall

Replace the placeholder gradients in `MEMORY_PHOTOS` inside `src/constants/letter.ts`, or extend `MemoryWall.tsx` to use real image URLs:

```ts
{ id: 1, caption: '...', imageUrl: '/photos/us-1.jpg' }
```

## Build for sharing

```bash
npm install
npm run build
npm run preview
```

Deploy via **Vercel** or **Netlify** (config included). See **[DEPLOY.md](./DEPLOY.md)** for step-by-step GitHub + hosting instructions.

## Easter eggs

- **5 clicks** on the landing headline
- **Konami code** (↑↑↓↓←→←→BA)
- **Ctrl+Shift+S**

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- Framer Motion
- Lucide Icons
- Canvas API (game)
- canvas-confetti

Made with love by Naman.
