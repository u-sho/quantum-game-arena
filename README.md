# Quantum Game Arena

![Quantum Game Arena](https://github.com/user-attachments/assets/c67841ea-cecc-485c-b372-b7c45ac61429)

Quantum Game Arena is an online game arena that allows you to play the "Quantum Games" without registration.
Quantum Games incorporate fundamental concepts of quantum mechanics.
You can enjoy the complexity of the quantum games.

powered by [`SvelteKit`](https://svelte.dev/docs/kit);

## License

The original project code is available under the [MIT License](./LICENSE).
The QuantumTicTacToe adaptation and the combined application are distributed under the
[GNU General Public License, version 3](./apps/arena/src/lib/games/quantum-tictactoe/LICENSE).
See [Licensing](./LICENSING.md) for the scope of each license and third-party notices.

## Prerequisites

The `devEngines` section of [package.json](./package.json) lists the required [Node.js](https://nodejs.org/) and npm versions for local development.

## Developing

The [Arena workspace](./apps/arena) contains the portal and Quantum Tic-Tac-Toe.
It resolves routes, saves theme preferences and declares its own environment variables.
It imports two private workspaces directly from source, without a separate package build.

- [`@qgame/ui`](./packages/ui) provides the Svelte header, footer, source links and global styles.
- [`@qgame/shared`](./packages/shared) provides the `theme`, `env` and `cache` entry points. These functions can run without Svelte or the DOM.

Use package exports such as `@qgame/ui/AppHeader.svelte` and `@qgame/shared/env`.
UI may import shared code. Neither package may import an app.

Run the following commands from the repository root. All workspaces use the root `package-lock.json`.

```bash
npm ci
npm run sync
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Deployment

This app is deployed on [Vercel](https://vercel.com) using [`@sveltejs/adapter-vercel`](https://svelte.dev/docs/kit/adapter-vercel).

- Pages are pre-rendered by default, including `/licenses`. The dynamic room route opts out.
- There are no server-side API routes or backend services.
- Vercel configuration is managed in [`apps/arena/vercel.json`](./apps/arena/vercel.json).

In the [Vercel dashboard](https://vercel.com/new), set the project's
[Root Directory](https://vercel.com/docs/monorepos) to `apps/arena`.
Keep [access to files outside the Root Directory](https://vercel.com/docs/monorepos/monorepo-faq)
enabled for the shared workspaces, root lockfile, TypeScript configuration and MIT license.
Use the repository root for deployments of revisions that predate the workspace migration.

## Building

Download the source archive linked from `/licenses` or check out the commit shown there.
From the extracted project root, use the Node.js and npm versions in [Prerequisites](#prerequisites).
The Vercel adapter is already configured.

```bash
npm ci
npm run sync
npm run build
```

Local builds can omit the revision. For Vercel Preview and Production, expose the
[system variables](https://vercel.com/docs/environment-variables/system-environment-variables)
`VERCEL_ENV` and `VERCEL_GIT_COMMIT_SHA`. The latter must identify the exact public source commit.
Before publishing, verify the archive and build instructions on `/licenses` and the notices in
`apps/arena/.vercel/output/static/licenses/` for both the client and the service worker.

> You can preview the built app with `npm run preview`, regardless of whether you installed an adapter. This should _not_ be used to serve your app in production.

## Format & Lint

Please exec formatter & linter before commit.

```bash
# check format
npm run format:dry

# fix format
npm run format

# check lint
npm run lint:dry

# fix lint
npm run lint
```

## Typecheck

Check the app, its service worker and both packages from the repository root.

```sh
npm run check
```

## Test

### Unit Test

The root test command runs the Arena and shared Vitest suites.
Arena coverage is written to `apps/arena/coverage`.

```sh
npm run test
```

## Component Naming

1. **Single-file component filename casing**: filenames of single-file components should be always PascalCase.
1. **Base component names**: base components (a.k.a. presentational, dumb, or pure components) that apply app-specific styling and conventions should all begin with `App` prefix.
1. **Tightly coupled component names**: child components that are tightly coupled with their parent should include the parent component name as a prefix.
1. **Order of words in component names**: component names should start with the highest-level (often most general) words and end with descriptive modifying words.
1. **Full-word component names**: component names should prefer full words over abbreviations.

Adapted from the [Vue.js Style Guide](https://vuejs.org/style-guide/), copyright (c) 2019 vuejs.
See the [MIT notice](./apps/arena/static/third-party-notices.txt).
