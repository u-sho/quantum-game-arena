# Licensing Quantum Game Arena

## Source files

- The project's original code is available under the [MIT License](./LICENSE), including the site shell, routing, original components in [`packages/ui`](./packages/ui), functions in [`packages/shared`](./packages/shared) and independent utilities such as `squareNames.ts`.
- The adapted [QuantumTicTacToe](./apps/tictactoe/src/lib/games/quantum-tictactoe/README.md) files marked `GPL-3.0-only` and their [extracted messages](./apps/tictactoe/src/lib/games/constants.ts) are distributed under the [GNU General Public License, version 3](./apps/tictactoe/src/lib/games/quantum-tictactoe/LICENSE). The MIT grant does not cover these files.
- The theme icons and the adapted Vue.js Style Guide excerpt retain their [MIT notices](./apps/arena/static/third-party-notices.txt). Dependencies retain their respective licenses.
- The software license does not grant trademark rights. The Quantum Game Arena logo belongs to the project. The home page photos and third-party brand marks are separate from the MIT code grant.

## Portal

The [Arena portal](./apps/arena) links to the standalone game and redirects legacy game URLs. Its original code is available under MIT. Its [license page](./apps/arena/src/routes/licenses/+page.svelte) includes the MIT text, notices and a link to its source revision.

## Quantum Tic-Tac-Toe

We distribute the [game](./apps/tictactoe), including the shared code in its build, as a whole under GPL version 3. You may modify and redistribute it under those terms. There is no warranty. The MIT grant remains available for the original code separately.

When redistributing a build, preserve copyright and license notices, identify changes and their dates, and provide the corresponding source under GPLv3 sections 4–6. The repository archive contains files under multiple licenses. Include the app, both shared packages, build configuration, scripts and lockfile. Keep the exact revision available to recipients at no additional charge. For a fork, update the repository URLs in [Arena](./apps/arena/src/lib/links.ts) and [Quantum Tic-Tac-Toe](./apps/tictactoe/src/lib/links.ts) before publishing.

See [Building](./README.md#building) for instructions. The game's `/licenses` page includes both license texts, third-party notices and links to the published revision.
