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
import GameBoardSquare from './GameBoardSquare.svelte';
import type { SquareType, StateType } from './QuantumTTT.type';
import { rowNames, columnNames } from './squareNames';

type Props = {
	cSquares: StateType['cSquares'];
	qSquares: StateType['qSquares'];
	cycleSquares: StateType['cycleSquares'];
	cycleMarks: StateType['cycleMarks'];
	collapseSquare: StateType['collapseSquare'];
	// Passes index of square that was clicked up to Game.handleSquareClick.
	onSquareClick: (i: SquareType) => void;
};

const { cSquares, qSquares, cycleSquares, cycleMarks, collapseSquare, onSquareClick }: Props =
	$props();
</script>

<div class="game-board">
	{#each rowNames as row, rowIndex (row)}
		<div class="game-board--row">
			{#each columnNames as column, columnIndex (column)}
				{const squareIndex = $derived((rowIndex * columnNames.length + columnIndex) as SquareType)}
				<GameBoardSquare
					cMark={cSquares[squareIndex]}
					qMarks={qSquares[squareIndex]}
					{cycleMarks}
					isHighlighted={!!cycleSquares?.length && cycleSquares.includes(squareIndex)}
					isBeingCollapsed={collapseSquare === squareIndex}
					onClick={(): void => {
						onSquareClick(squareIndex);
					}}
					squareName={`${row} ${column} square`}
				/>
			{/each}
		</div>
	{/each}
</div>

<style>
.game-board {
	border: 2px solid var(--theme-color);
	display: flex;
	flex-wrap: nowrap;
	flex-direction: column;
	justify-content: center;
	align-items: center;
}

.game-board--row {
	display: flex;
	flex-wrap: nowrap;
	flex-direction: row;
	justify-content: center;
	align-items: center;
}
</style>
