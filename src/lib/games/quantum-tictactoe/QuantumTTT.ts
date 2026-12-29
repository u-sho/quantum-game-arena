/**
 * SPDX-License-Identifier: GPL-3.0-only
 * QuantumTicTacToe, adapted for Quantum Game Arena in 2021. See README.md for dated changes.
 *   Copyright (C) 2021  Shouhei Uechi
 *   Copyright (C) 2021  Takuma Nishimura (Japanese translation)
 *   Copyright (C) 2017  Rohan Pandit, available at <https://github.com/rohanp/QuantumTicTacToe>
 *
 * This file is part of QuantumTicTacToe.
 *
 * QuantumTicTacToe is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3 only.
 *
 * QuantumTicTacToe is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with QuantumTicTacToe.  If not, see <https://www.gnu.org/licenses/>.
 */

import type { ConstArray, MaxLengthArray, RequiredAtLeastOne } from '#lib/types/generics.ts';
import type {
	MarkType,
	PlayerType,
	SquareType,
	StateType,
	StatusType,
	SubTurnType,
	TurnNumType
} from './QuantumTTT.type';
import Graph from './Graph';
import { messages } from '#lib/games/constants.ts';

export default class QuantumTTT {
	protected _g: Graph;
	state: StateType;
	constructor() {
		this._g = new Graph();
		this.timer = this.timer.bind(this);
		this.state = {
			cSquares: [null, null, null, null, null, null, null, null, null],
			qSquares: [[], [], [], [], [], [], [], [], []],
			currentTurn: 1,
			currentSubTurn: 0,
			lastMove: null,
			cycleSquares: null,
			cycleMarks: null,
			collapseSquare: null,
			isOver: false,
			leftTimes: {
				X: 60 * 5,
				Y: 60 * 5
			},
			scores: { X: 0, Y: 0 },
			status: messages.xTurn
		};
	}

	setState(obj: Readonly<RequiredAtLeastOne<StateType>>): void {
		Object.assign(this.state, obj);
	}
	setLeftTimes(obj: Readonly<RequiredAtLeastOne<StateType['leftTimes']>>): void {
		Object.assign(this.state.leftTimes, obj);
	}

	whoseTurn(): PlayerType {
		return this.state.currentSubTurn < 2 ? 'X' : 'Y';
	}
	notWhoseTurn(): PlayerType {
		return this.state.currentSubTurn < 2 ? 'Y' : 'X';
	}

	timer = (): void => {
		if (this.whoseTurn() === 'X' && !this.state.cycleSquares?.length) {
			if (this.state.leftTimes.X <= 0) {
				this.setState({
					isOver: true,
					status: messages.xTimeout
				});
			} else {
				this.setLeftTimes({ X: this.state.leftTimes.X - 1 });
			}
		}

		if (this.whoseTurn() === 'Y' && !this.state.cycleSquares?.length) {
			if (this.state.leftTimes.Y <= 0) {
				this.setState({
					isOver: true,
					status: messages.yTimeout
				});
			} else {
				this.setLeftTimes({ Y: this.state.leftTimes.Y - 1 });
			}
		}
	};

	// dispatches click to appropriate handler based on state
	handleSquareClick(i: SquareType): StatusType {
		if (this.state.currentTurn === 1 && this.state.currentSubTurn === 0)
			// initialize timer at game start
			setInterval(this.timer, 1000);

		if (this.state.isOver) return messages.warns.gameHasBeenOver;

		if (this.state.cycleSquares) return this._handleCyclicEntanglement(i);

		if (this.state.cSquares[i]) return messages.warns.occupiedSquare;

		if (this.isSecondMove() && this.state.lastMove === i) return messages.warns.sameSquare;

		return this._handleNormalMove(i);
	}

	// adds quantum mark to square that was clicked on then checks if that created a cycle
	private _handleNormalMove(i: SquareType): StatusType {
		const qSquares = [...this.state.qSquares] as unknown as StateType['qSquares'];
		const marker: MarkType = `${this.whoseTurn()}${this.state.currentTurn}`;

		if (qSquares[i].length >= 1)
			(qSquares[i] as Exclude<StateType['qSquares'][SquareType], []>).push(marker);
		else qSquares[i] = [marker];

		if (!this._g.hasNode(i)) this._g.addNode(i);
		if (this.isSecondMove()) this._g.addEdge(this.state.lastMove as SquareType, i, marker);

		// if cycle is not null, there is a cyclic entanglement.
		const cycle = this._g.getCycle(i);
		if (cycle) {
			const msg =
				this.notWhoseTurn() === 'X'
					? messages.entanglement.selectSquareX
					: messages.entanglement.selectSquareY;
			this.setState({
				qSquares,
				cycleSquares: cycle[0] as MaxLengthArray<SquareType, 9>,
				cycleMarks: cycle[1] as MaxLengthArray<MarkType, 9>,
				lastMove: i
			});
			return msg;
		}

		this.setState({
			qSquares,
			currentTurn: (this.state.currentTurn +
				Number(this.state.currentSubTurn === 3)) as TurnNumType,
			currentSubTurn: ((this.state.currentSubTurn + 1) % 4) as SubTurnType,
			lastMove: i
		});

		if (this.isSecondMove()) return messages.secondMove;

		return this.whoseTurn() === 'X' ? messages.xTurn : messages.yTurn;
	}

	// selects square to be collapse point
	private _handleCyclicEntanglement(i: SquareType): StatusType {
		if (!(this.state.cycleSquares as Exclude<StateType['cycleSquares'], null | []>).includes(i))
			return messages.warns.selectCyclicSquare;

		this.setState({ collapseSquare: i });
		return messages.entanglement.selectMark;
	}

	// collapse square and propagates changes outward
	handleCollapse(mark: MarkType): StatusType {
		if (import.meta.env.DEV) console.log(mark);
		const i = this.state.collapseSquare as SquareType;
		const visited = new Set([mark]);

		this._handleCollapseHelper(mark, i, visited);

		const scores = _calculateScores(this.state.cSquares);
		if (scores === null) {
			this.setState({
				cycleSquares: null,
				cycleMarks: null,
				collapseSquare: null,
				currentTurn: (this.state.currentTurn +
					Number(this.state.currentSubTurn === 3)) as TurnNumType,
				currentSubTurn: ((this.state.currentSubTurn + 1) % 4) as SubTurnType
			});

			return this.whoseTurn() === 'X' ? messages.xTurn : messages.yTurn;
		}

		// end of the game
		const status = _getWinnerMsg(scores);

		this.setState({
			status,
			isOver: true,
			scores: {
				X: this.state.scores.X + scores.X,
				Y: this.state.scores.Y + scores.Y
			},
			cycleSquares: null,
			cycleMarks: null,
			collapseSquare: null
		});

		return status;
	}

	private _handleCollapseHelper(mark: MarkType, i: SquareType, visited: Set<MarkType>): void {
		const cSquares = [...this.state.cSquares] as unknown as StateType['cSquares'];
		const qSquares = [...this.state.qSquares] as unknown as StateType['qSquares'];
		cSquares[i] = mark;
		qSquares[i] = [];

		this.setState({ cSquares, qSquares });

		for (const edge of this._g.getNode(i)?.edges ?? []) {
			if (!visited.has(edge.key)) {
				visited.add(edge.key);
				this._handleCollapseHelper(edge.key, edge.end.id, visited);
			}
		}
		return;
	}

	isSecondMove(): boolean {
		return this.state.currentSubTurn === 1 || this.state.currentSubTurn === 3;
	}
}

export type CollapseChoices = [MarkType, MarkType];

export function getCollapseChoices({
	collapseSquare,
	cycleMarks,
	qSquares
}: Readonly<StateType>): CollapseChoices | undefined {
	if (collapseSquare === null || !cycleMarks?.length) return undefined;

	// Only squares on the current cycle can be selected. Exactly two cycle edges
	// meet at each such square, even if it also has marks outside the cycle.
	const [first, second] = qSquares[collapseSquare].filter((mark) => cycleMarks.includes(mark));
	return [first, second];
}

type LineType = ConstArray<SquareType, 3>;
type WinnerType = [TurnNumType, PlayerType, LineType];
type WinnersType = WinnerType[];
function _calculateWinners(squares: Readonly<ConstArray<MarkType | null, 9>>): WinnersType {
	const lines = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6]
	] satisfies ConstArray<LineType, 8>;

	const winners: WinnersType = [];
	for (const line of lines) {
		const [s1, s2, s3] = [squares[line[0]], squares[line[1]], squares[line[2]]];
		if (s1 && s2 && s3 && s1[0] === s2[0] && s1[0] === s3[0]) {
			const subscripts = [s1[1], s2[1], s3[1]].map((v) => parseInt(v, 10));
			winners.push([Math.max(...subscripts) as TurnNumType, s1[0] as PlayerType, line]);
		}
	}

	return winners;
}

type OneGameScoresType = Record<PlayerType, 0 | 0.5 | 1 | 1.5>;
function _calculateScores(
	squares: Readonly<ConstArray<MarkType | null, 9>>
): null | OneGameScoresType {
	const winners = _calculateWinners(squares);

	if (winners.length === 0 && squares.filter((x) => !x).length > 1) return null;

	winners.sort((line1: Readonly<WinnerType>, line2: Readonly<WinnerType>): -1 | 0 | 1 => {
		if (line1[0] < line2[0]) return 1;
		if (line1[0] > line2[0]) return -1;
		if (line1[1] === 'X') return -1;
		return 0;
	});

	const scores: OneGameScoresType = { X: 0, Y: 0 };
	if (winners.length >= 1) scores[winners[0][1]] = 1;
	if (winners.length >= 2) scores[winners[1][1]] += 0.5;
	if (winners.length === 3) scores[winners[2][1]] += 0.5;

	return scores;
}

function _getWinnerMsg(scores: Readonly<OneGameScoresType>): StatusType {
	if (scores.X === 1.5) return `${messages.xDoubleWin}\n${messages.xGets15Points}`;
	if (scores.Y === 1.5) return `${messages.yDoubleWin}\n${messages.yGets15Points}`;
	if (scores.X + scores.Y === 0) return messages.draw;

	let msg: StatusType = scores.X > scores.Y ? messages.xWin : messages.yWin;
	if (scores.X + scores.Y === 1.5) {
		msg = messages.drawer;
	}
	if (scores.X === 1) msg += `\n${messages.xGets10Points}`;
	if (scores.Y === 1) msg += `\n${messages.yGets10Points}`;
	if (scores.X === 0.5) msg += `\n${messages.xGets05Points}`;
	if (scores.Y === 0.5) msg += `\n${messages.yGets05Points}`;

	return msg;
}
