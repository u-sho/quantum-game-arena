<!--
	QuantumTicTacToe is made by Rohan Pandit in 2017 and changed by Shouhei Uechi in 2021.
	  Copyright (C) 2021  Shouhei Uechi
	  Copyright (C) 2017  Rohan Pandit, available at <https://github.com/rohanp/QuantumTicTacToe/tree/master/>

	This file is part of QuantumTicTacToe.

	QuantumTicTacToe is free software: you can redistribute it and/or modify
	it under the terms of the GNU General Public License as published by
	the Free Software Foundation, either version 3 of the License, or
	(at your option) any later version.

	QuantumTicTacToe is distributed in the hope that it will be useful,
	but WITHOUT ANY WARRANTY; without even the implied warranty of
	MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
	GNU General Public License for more details.

	You should have received a copy of the GNU General Public License
	along with QuantumTicTacToe.  If not, see <https://www.gnu.org/licenses/>.
-->
<script lang="ts">
import type { MaxLengthArray } from '#lib/types/generics.ts';
import { getRandomInt } from '#lib/utils/getRandomInt.ts';
import { getOrdinal } from '#lib/utils/getNumeral.ts';
import { sleep } from '#lib/utils/sleep.ts';

import GameBoard from './GameBoard.svelte';
import GameInfo from './GameInfo.svelte';
import GameFooter from './GameFooter.svelte';
import type { MarkType, SquareType } from './QuantumTTT.type';
import Game, { getCollapseChoices } from './QuantumTTT';
import { messages } from '#lib/games/constants.ts';

let game = new Game();
let gameCount = 1;

let gameState = $state.raw({ ...game.state });
let message = $state(game.state.status);

const choices = $derived(getCollapseChoices(gameState));

const handleSquareClick = (i: SquareType): void => {
	if (game.state.isOver) return;
	const isPlayerMove = game.whoseTurn() === 'X' && !gameState.cycleSquares;
	const isPlayerResolvableCollapse =
		game.whoseTurn() === 'Y' && gameState.cycleSquares && gameState.cycleSquares.length > 0;
	if (isPlayerMove || isPlayerResolvableCollapse) {
		const status = game.handleSquareClick(i);

		if (import.meta.env.DEV) console.table(game.state);
		gameState = { ...game.state };
		message = status;
	} else {
		message = messages.thinking;
		return;
	}

	const isAIResolvableCollapse =
		game.whoseTurn() === 'X' && gameState.cycleSquares && gameState.cycleSquares.length > 0;
	if (isAIResolvableCollapse) {
		message = messages.thinking;
		sleep(1200)
			.then(async () => {
				await aiHandleCollapse();
				await sleep(700);

				if (game.state.isOver) {
					message = game.state.status;
					return;
				}

				message = messages.thinking;
				await sleep(1200);
				aiMove();
				return;
			})
			.catch((err: unknown) => {
				console.error(err);
			});
		return;
	}

	const isAIMove = game.whoseTurn() === 'Y' && !gameState.cycleSquares;
	if (isAIMove) {
		message = messages.thinking;
		sleep(1200)
			.then(() => {
				aiMove();
			})
			.catch((err: unknown) => {
				console.error(err);
			});
	}
	return;
};

const aiMove = (): void => {
	let cSquares: MaxLengthArray<SquareType, 9> = [];
	for (let i = 0; i < 9; i++) {
		if (gameState.cSquares[i as SquareType] !== null) cSquares = [...cSquares, i as SquareType];
	}
	const aiMove1 = getRandomInt({ min: 0, max: 8, excepts: cSquares }) as SquareType;
	const aiMove2 = getRandomInt({ min: 0, max: 8, excepts: [...cSquares, aiMove1] }) as SquareType;
	game.handleSquareClick(aiMove1);

	const status = game.handleSquareClick(aiMove2);
	gameState = { ...game.state };
	message = status;
	return;
};

const aiHandleCollapse = async (): Promise<void> => {
	if (gameState.cycleSquares != null) {
		const randomInt = getRandomInt({ min: 0, max: gameState.cycleSquares.length - 1 });
		const aiChoiceSquare = gameState.cycleSquares[randomInt];
		game.handleSquareClick(aiChoiceSquare);
		gameState = { ...game.state };
	}

	message = messages.thinking;
	await sleep(1200);
	if (choices === undefined) return;
	const aiChoiceMark = choices[getRandomInt({ min: 0, max: choices.length - 1 })];
	game.handleCollapse(aiChoiceMark);
	gameState = { ...game.state };

	message = messages.entanglement.resolved;
	return;
};

const handleCollapse = (mark: MarkType): void => {
	const isPlayerResolvableCollapse = game.whoseTurn() === 'Y';
	if (!isPlayerResolvableCollapse) return;

	const status = game.handleCollapse(mark);

	gameState = { ...game.state };
	message = status;
	return;
};

const handleNextGameClick = (): void => {
	game = new Game();
	game.setState({ scores: { ...gameState.scores } });
	gameCount += 1;

	gameState = { ...game.state };
	message = `The ${getOrdinal(gameCount)} game!\n${game.state.status}`;
	return;
};

const handleResetGameClick = (): void => {
	game = new Game();
	gameCount = 1;

	gameState = { ...game.state };
	message = game.state.status;
	return;
};
</script>

<div class="game">
	<GameBoard
		cSquares={gameState.cSquares}
		qSquares={gameState.qSquares}
		cycleSquares={gameState.cycleSquares}
		cycleMarks={gameState.cycleMarks}
		collapseSquare={gameState.collapseSquare}
		onSquareClick={handleSquareClick}
	/>
	<GameInfo
		{choices}
		status={message}
		isGameOver={gameState.isOver}
		scores={gameState.scores}
		onChoiceClick={handleCollapse}
		onNextGameClick={handleNextGameClick}
		onResetGameClick={handleResetGameClick}
	/>
</div>
<GameFooter />

<style>
.game {
	display: flex;
	flex-direction: row;
	justify-content: center;
	flex-wrap: wrap;
	margin-top: 50px;
}
</style>
