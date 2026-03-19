# CLAUDE.md

## Project overview

This project is an assistive technology that allows someone with speech issues to communicate quickly, by clicking spoken word tiles. Although commercial products exist, they can be very expensive.

The design uses the Web Speech API to implement a "see and say" web application that can be run in offline mode without a server. The homepage will present several broad categories of phrase (such as "medical", "social", "work", "shopping", or "personal".) Clicking on any of these category tile icons will show a list of specific short sentences. Tapping on any sentence will cause it to be read aloud. It is designed to be personalized by allowing the user to add their own sentences to any category.

## Architecture and key requirements
This project is a single page application using Vue.js 3 and the composition API. It is designed primarily for mobile phone web browsers, and should be compatible with use in an offline mode. All assets should be easily cachable, and all persistent data should be stored using HTML5 LocalStorage.

This application implements an assistive technology capability. It should emphasize large, clear UI and accessibility best practices. It should be usable without internet access, and support personalization via customization options and extensibility.

## Commands

```sh
npm run dev          # Start dev server with HMR
npm run build        # Type-check + production build
npm run lint         # Run oxlint then eslint (both with --fix)
npm run format       # Prettier format src/
npm run type-check   # vue-tsc type check only
```

No test framework is configured yet.

## Architecture

Vue 3 + TypeScript + Vite single-page app with vue-router.

- `src/router/index.ts` — vue-router instance (HTML5 history mode); routes defined here

The application saves settings via HTML5 localStorage on the device. It should persist indefinitely (or as long as possible). Example settings include:

* Custom user-defined phrases (organized by category)
* Selection of preferred voice
* Speaking speed
