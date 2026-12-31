# Licensing Quantum Game Arena

## Source files

- The project's original code is available under the [MIT License](./LICENSE), including the site shell, routing, original components in [`packages/ui`](./packages/ui), functions in [`packages/shared`](./packages/shared) and independent utilities such as `squareNames.ts`.
- The adapted [QuantumTicTacToe](./apps/arena/src/lib/games/quantum-tictactoe/README.md) files marked `GPL-3.0-only` and their [extracted messages](./apps/arena/src/lib/games/constants.ts) are distributed under the [GNU General Public License, version 3](./apps/arena/src/lib/games/quantum-tictactoe/LICENSE). The MIT grant does not cover these files.
- The theme icons and the adapted Vue.js Style Guide excerpt retain their [MIT notices](./apps/arena/static/third-party-notices.txt). Dependencies retain their respective licenses.
- The software license does not grant trademark rights. The Quantum Game Arena logo belongs to the project. The home page photos and third-party brand marks are separate from the MIT code grant.

## Combined application

We distribute the application that incorporates QuantumTicTacToe as a whole under GPL version 3. You may modify and redistribute it under those terms. There is no warranty. The MIT grant remains available for the original code separately.

When redistributing a build, preserve copyright and license notices, identify changes and their dates, and provide the corresponding source under GPLv3 sections 4–6. The repository archive contains files under multiple licenses. Include the app, both shared packages, build configuration, scripts and lockfile. Keep the exact revision available to recipients at no additional charge. For a fork, update [the repository URL](./apps/arena/src/lib/links.ts) before publishing.

See [Building](./README.md#building) for instructions. The built site's `/licenses` page includes both license texts, third-party notices and links to the published revision.
