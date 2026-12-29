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
import type { MarkType, StateType } from './QuantumTTT.type';

type GameBoardSquareMarksQuantumProps = {
	qMarks: StateType['qSquares'][0];
	cycleMarks: StateType['cycleMarks'];
	isHighlighted: boolean;
	isBeingCollapsed: boolean;
};
const { qMarks, cycleMarks, isHighlighted, isBeingCollapsed }: GameBoardSquareMarksQuantumProps =
	$props();

const getTextColor = (mark: MarkType): 'white' | 'blue' | 'red' => {
	if (!cycleMarks?.length) return 'white';
	if (cycleMarks.includes(mark)) {
		if (isBeingCollapsed) return 'red';
		if (isHighlighted) return 'blue';
	}
	return 'white';
};
</script>

<div class="quantum-marks">
	{#each qMarks as m (m)}
		<span class={getTextColor(m)}>{m[0]}<sub>{m[1]}</sub></span>
	{/each}
</div>

<style>
.quantum-marks {
	box-sizing: border-box;
	margin: 0;
	padding: 8px;
	width: 100%;
	height: 100%;
	display: flex;
	flex-wrap: wrap;
	justify-content: flex-start;
	align-items: flex-start;
	cursor: pointer;
	user-select: none;
	-moz-user-select: none;
	-webkit-user-select: none;
}

.white,
.blue,
.red {
	margin: 4px 8px;
	font-size: 24px;
	font-weight: bold;
	line-height: 32px;

	@media screen and (max-width: 600px) {
		width: calc(100% / 3 - 8px);
		margin: 2px 4px;
		text-align: center;
		font-size: 21px;
		line-height: 28px;
	}

	@media screen and (max-width: 400px) {
		font-size: 18px;
		line-height: 24px;
	}
}

.white {
	color: var(--bg-light-color);
	text-shadow:
		1px 1px 6px var(--theme-color),
		1px 1px 12px var(--theme-color),
		1px 1px 18px var(--theme-color),
		1px 1px 24px var(--theme-color);
}

.blue {
	color: var(--theme-color);
}

.red {
	color: var(--accent-color);
}
</style>
