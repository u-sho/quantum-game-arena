# Quantum Game Arena

![Quantum Game Arena](https://github.com/user-attachments/assets/c67841ea-cecc-485c-b372-b7c45ac61429)

Quantum Game Arena is an online game arena that allows you to play the "Quantum Games" without registration.
Quantum Games incorporate fundamental concepts of quantum mechanics.
You can enjoy the complexity of the quantum games.

powered by [`SvelteKit`](https://svelte.dev/docs/kit);

## License

The portal and the project's original shared code are available under the [MIT License](./LICENSE).
The Quantum Tic-Tac-Toe application is distributed as a whole under the
[GNU General Public License, version 3 only](./apps/tictactoe/src/lib/games/quantum-tictactoe/LICENSE).
The source archive includes both apps. See [Licensing](./LICENSING.md) for scope and third-party notices.

## Prerequisites

The `devEngines` section of [package.json](./package.json) lists the required [Node.js](https://nodejs.org/) and npm versions for local development.

## Developing

| Workspace                               | Local address         | Production                  |
| --------------------------------------- | --------------------- | --------------------------- |
| [Arena portal](./apps/arena)            | http://localhost:3000 | https://qgame.app           |
| [Quantum Tic-Tac-Toe](./apps/tictactoe) | http://localhost:3001 | https://tictactoe.qgame.app |

Each app has its own routing, environment variables, license page, manifest and service worker.
Both import two private workspaces directly from source.

- [`@qgame/ui`](./packages/ui) provides the Svelte header, footer, source links and global styles.
- [`@qgame/shared`](./packages/shared) provides the `theme`, `env` and `cache` entry points. These functions can run without Svelte or the DOM.

Use package exports such as `@qgame/ui/AppHeader.svelte` and `@qgame/shared/env`.
UI may import shared code. Neither package may import an app. The apps link to each other by URL.

Run the following commands from the repository root. All workspaces use the root `package-lock.json`.

```bash
npm ci
npm run sync
npm run dev

# To start only one server
npm run dev:arena
npm run dev:tictactoe
```

Use `localhost` for both apps. Arena shares its theme using a cookie. The game reads it until
the player selects a theme locally. An explicit automatic theme follows the browser. Opening the
game via an old bookmark before visiting the updated portal may leave the portal preference unavailable.

## Deployment

Use two [Vercel projects](https://vercel.com/docs/monorepos) with Root Directories
`apps/arena` and `apps/tictactoe`. Keep [access to files outside the Root Directory](https://vercel.com/docs/monorepos/monorepo-faq)
enabled for the packages, shared Vite and TypeScript configuration, root lockfile and MIT license.
Both apps use [adapter-vercel](https://svelte.dev/docs/kit/adapter-vercel).

- Connect both projects to the same Git repository. Each app's `vercel.json` lists the other project's
  ID in [Related Projects](https://vercel.com/docs/monorepos#how-to-link-projects-together-in-a-monorepo).
  Git Preview builds use the matching `preview.branch` hostname from `VERCEL_RELATED_PROJECTS`
  and fail if it is missing. No per-branch URL settings are needed. CLI deployments do not supply this variable.
  Verify both deployments on the branch since a branch alias does not pin a commit.
  Separate `vercel.app` hosts do not share the theme cookie.
- Production uses the public domains above. Check the published revision and notices on both
  `/licenses` pages. Enable the game domain and verify direct visits before switching the portal.
- The portal permanently redirects both legacy menu URLs, the tutorial and single-segment
  play URLs with HTTP 308, preserving room IDs and query strings. Keep the destination URLs
  available because clients can cache these redirects. The old game manifest and icons remain
  available on the portal.
- Check the game menu, tutorial, `/play/ai`, `/play/human` and a direct reload of `/play/room-42`.
  Room URLs still render offline play. Verify existing PWA launches online and check both caches.

## Building

Download the source archive linked from `/licenses` or check out the commit shown there.
From the extracted project root, use the Node.js and npm versions in [Prerequisites](#prerequisites).
The Vercel adapter is already configured for each app.

```bash
npm ci
npm run sync
npm run build

# Or build a single application after install and sync
npm run build --workspace @qgame/arena
npm run build --workspace @qgame/tictactoe
```

Local builds can omit the revision. For Vercel Preview and Production, expose the
[system variables](https://vercel.com/docs/environment-variables/system-environment-variables)
`VERCEL_ENV` and `VERCEL_GIT_COMMIT_SHA`. The latter must identify the exact public source commit.
Before publishing, verify the archive and build instructions on `/licenses` and the notices in
`apps/<app>/.vercel/output/static/licenses/` for both the client and the service worker.

> You can preview both built apps with `npm run preview`, regardless of whether you installed an adapter. This should _not_ be used to serve your app in production.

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

Check both apps, their service workers and both packages from the repository root.

```sh
npm run check
```

## Test

### Unit Test

The root test command runs the Vitest suites for both apps and the shared package.
Each app writes coverage to its own `coverage` directory.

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
