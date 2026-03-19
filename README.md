# See and Say

> **WARNING**  
> This repository is AI generated in a short session. No guarantees are provided.

An offline-capable assistive communication web app. Users with speech difficulties can tap category tiles to browse pre-written phrases, which are then read aloud using the browser's Web Speech API. Phrases and voice settings are fully customizable and stored locally on the device.

## Features

- Phrase categories
- Customize with user-specified phrases (add, remove, reorder)
- Customize voice, within limits of basic device support
- Works offline — no server required after initial load
- Mobile-first design

## Development

```sh
npm install       # Install dependencies
npm run dev       # Start dev server with hot reload
npm run build     # Type-check and build for production
npm run lint      # Run oxlint + eslint (with --fix)
npm run format    # Prettier format
npm run type-check
```

## Deploying to GitHub Pages

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and deploys the app automatically on every push to `main`.

**One-time setup required after forking:**

1. Go to your fork's **Settings → Pages**
2. Under **Build and deployment → Source**, select **"GitHub Actions"**
3. Push a commit to `main` — the workflow will handle the rest

The deployed app will be available at `https://<your-username>.github.io/<repo-name>/`.

> **Note:** If you rename the repository, no code changes are needed. The workflow reads the repo name at build time to set the correct base URL automatically.
