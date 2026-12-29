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
import { resolve } from '$app/paths';
</script>

<div class="game-footer">
	<p>
		<small>
			<a rel="license" href={resolve('/licenses')}>GNU GPL v3.0・ソースコード</a>
		</small>
		<br />
		<small>
			<a href="https://github.com/rohanp/QuantumTicTacToe">原作 QuantumTicTacToe</a>
			&copy; 2017 Rohan Pandit
			<br />
			移植・改変 &copy; 2021 <a rel="author" href="https://github.com/u-sho">Shouhei Uechi</a>
			／ 日本語訳 &copy; 2021 Takuma Nishimura
		</small>
	</p>
</div>

<style>
.game-footer {
	width: 100%;
	margin-top: 50px;
	text-align: center;
	background-color: var(--footer-bg-color);
	color: white;
	& p {
		line-height: 1.2;
		margin-block: 0.5lh;
		margin-inline: 1rem;
	}
	& a {
		color: white;
		text-decoration-line: underline;
		&[rel='license'] {
			font-style: italic;
		}
	}
}
</style>
