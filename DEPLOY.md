# Deploy this birthday app

## 1. Push to GitHub

```bash
cd /Users/cubastion/Desktop/SANBDAY
git init   # skip if already done
git add .
git commit -m "Birthday surprise for Sanskriti"
```

Create a new repo on GitHub (private recommended), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

## 2. Host on Vercel (recommended)

1. Go to [vercel.com](https://vercel.com) → Sign in with GitHub
2. **Add New Project** → Import your repo
3. Settings are auto-detected from `vercel.json`:
   - Build: `npm run build`
   - Output: `dist`
4. Click **Deploy** → share the live URL

## 3. Or host on Netlify

1. [app.netlify.com](https://app.netlify.com) → **Import from Git**
2. Build command: `npm run build` · Publish: `dist` (see `netlify.toml`)
3. Deploy

## 4. Before you share the link

- [ ] Replace the letter in `src/constants/letter.ts`
- [ ] Add photos to the memory wall (optional)
- [ ] Run locally: `npm install && npm run dev`

## Local build check

```bash
npm install
npm run build
npm run preview
```
