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
import QuantumMarks from './GameBoardSquareMarksQuantum.svelte';
import ClassicalMark from './GameBoardSquareMarkClassical.svelte';
import type { StateType } from './QuantumTTT.type';
import type { SquareName } from './squareNames';

type GameBoardSquareProps = {
	cMark: StateType['cSquares'][0];
	qMarks: StateType['qSquares'][0];
	cycleMarks: StateType['cycleMarks'];
	isHighlighted: boolean;
	isBeingCollapsed: boolean;
	onClick: () => void;
	squareName: SquareName;
};
const {
	cMark,
	qMarks,
	cycleMarks,
	isHighlighted,
	isBeingCollapsed,
	onClick,
	squareName
}: GameBoardSquareProps = $props();

const squareClass = $derived(
	cMark
		? 'square'
		: `square${isHighlighted ? ' highlighted' : ''}${isBeingCollapsed ? ' selected' : ''}`
);

const ariaLabel = $derived(
	`${cMark ? `Classical ${cMark}` : qMarks.length > 0 ? `Quantum ${qMarks.join(', ')}` : ''} on ${squareName}`
);
</script>

<div
	class={squareClass}
	onclick={(e: MouseEvent): void => {
		e.preventDefault();
		onClick();
	}}
	onkeypress={(e: KeyboardEvent): void => {
		if (e.key !== 'Enter' && e.key !== ' ') return;
		e.preventDefault();
		onClick();
	}}
	aria-label={ariaLabel}
	role="button"
	tabindex="0"
>
	<div>
		<span class="border-dashing"><i></i></span>
		<span class="border-dashing"><i></i></span>
		<span class="border-dashing"><i></i></span>
		<span class="border-dashing"><i></i></span>
	</div>
	{#if cMark}
		<ClassicalMark {cMark} />
	{/if}
	{#if qMarks}
		<QuantumMarks {isHighlighted} {isBeingCollapsed} {qMarks} {cycleMarks} />
	{/if}
</div>

<style>
.square {
	background: var(--bg-color);
	border: 2px solid var(--theme-color);
	height: 160px;
	width: 160px;
	margin: -1px;

	@media screen and (max-width: 600px) {
		width: 30vw;
		height: 30vw;
	}
}

.selected {
	color: var(--accent-color);
}

.highlighted {
	position: relative;
	overflow: hidden;
	color: var(--theme-color);

	& .border-dashing {
		display: block;
		width: 100%;
		height: 100%;
		position: absolute;

		&:nth-of-type(1) {
			transform: rotate(0deg);
		}
		&:nth-of-type(2) {
			transform: rotate(90deg);
		}
		&:nth-of-type(3) {
			transform: rotate(180deg);
		}
		&:nth-of-type(4) {
			transform: rotate(270deg);
		}

		& i {
			border-bottom: 5px dashed var(--theme-color);
			display: block;
			position: absolute;
			left: 0;
			top: 0;
			width: 200%;
			animation: slideDash 2.5s infinite linear;
		}
	}
}

@keyframes slideDash {
	from {
		transform: translateX(-50%);
	}
	to {
		transform: translateX(0%);
	}
}
</style>
