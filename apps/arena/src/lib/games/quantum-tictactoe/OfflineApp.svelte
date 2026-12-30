<!--
	SPDX-License-Identifier: GPL-3.0-only
	QuantumTicTacToe, adapted for Quantum Game Arena in 2021. See README.md for dated changes.
	  Copyright (C) 2021  Shouhei Uechi
	  Copyright (C) 2017  Rohan Pandit, available at <https://github.com/rohanp/QuantumTicTacToe>

	This file is part of QuantumTicTacToe.

	QuantumTicTacToe is free software: you can redistribute it and/or modify
	it under the terms of the GNU General Public License as published by
	the Free Software Foundation, version 3 only.

	QuantumTicTacToe is distributed in the hope that it will be useful,
	but WITHOUT ANY WARRANTY; without even the implied warranty of
	MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
	GNU General Public License for more details.

	You should have received a copy of the GNU General Public License
	along with QuantumTicTacToe.  If not, see <https://www.gnu.org/licenses/>.
-->
<script lang="ts">
import { getOrdinal } from '#lib/utils/getNumeral.ts';

import GameBoard from './GameBoard.svelte';
import GameInfo from './GameInfo.svelte';
import GameFooter from './GameFooter.svelte';
import type { MarkType, SquareType } from './QuantumTTT.type';
import Game, { getCollapseChoices } from './QuantumTTT';

let game = new Game();
let gameCount = 1;

let gameState = $state.raw({ ...game.state });
let message = $state(game.state.status);

const choices = $derived(getCollapseChoices(gameState));

const handleSquareClick = (i: SquareType): void => {
	const status = game.handleSquareClick(i);
	if (import.meta.env.DEV) console.table(game.state);

	gameState = { ...game.state };
	message = status;
	return;
};

const handleCollapse = (mark: MarkType): void => {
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
