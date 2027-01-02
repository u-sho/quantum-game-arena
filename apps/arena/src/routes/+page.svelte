<script lang="ts">
import AppFooter from '#lib/AppFooter.svelte';

import LogoTitleRowWhite from '#lib/assets/logo-title_row-white.svg.svelte';
import heroImage from '#lib/assets/hero.webp';
import goGameImage from '#lib/assets/gogame.webp';
import shogiImage from '#lib/assets/shogi.webp';
import tictactoeImage from '#lib/assets/tic-tac-toe.webp';

import { TICTACTOE_ORIGIN } from '#lib/links.ts';
import { fromAction, type Attachment } from 'svelte/attachments';
import { scrollTo, type ScrollToOptions } from 'svelte-scrolling';

let footerHeight = $state<number>();
let aboutScrollMarginTop = $state(0);

const measureAboutScrollMargin: Attachment = (section) => {
	aboutScrollMarginTop = Number.parseFloat(getComputedStyle(section).scrollMarginTop);
};

const scrollToAbout = fromAction(scrollTo, (): ScrollToOptions => ({
	ref: 'about',
	offset: -aboutScrollMarginTop,
	duration: 1500
}));
</script>

<svelte:head>
	<link rel="canonical" href="https://qgame.app" />
	<title>Quantum Game Arena</title>
	<meta property="og:url" content="https://qgame.app" />
	<meta property="og:title" content="Quantum Game Arena" />
</svelte:head>

<article style:padding-bottom={footerHeight === undefined ? undefined : `${footerHeight}px`}>
	<header class="hero" id="top">
		<img src={heroImage} alt="" />
		<LogoTitleRowWhite
			style="width: 100%; max-width: var(--contents-width-text); margin: 0 10px 20vh; z-index: 1;"
		/>
		<!-- eslint-disable svelte/no-navigation-without-resolve https://github.com/sveltejs/kit/pull/14756 -->
		<a data-sveltekit-reset="false" href="/#about" {@attach scrollToAbout}>
			<span>Start!</span>
		</a>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	</header>

	<section id="about" {@attach measureAboutScrollMargin}>
		<h1 class="section-title">About</h1>
		<p>
			Quantum Game Arena
			は、「量子ゲーム」をアカウント登録なしで遊ぶことができるオンライン遊技場です。
			<br />
			量子力学の基本的な概念を取り入れた「量子ゲーム」は、複雑ゆえに遊びごたえのあるプレイ感を楽しめます。
		</p>
	</section>
	<section id="howtoplay">
		<h1 class="section-title">How to Play</h1>
		<ul class="playflow">
			<li>
				<p>Step1</p>
				<p>ゲームを選択</p>
			</li>
			<li>
				<p>Step2</p>
				<p>ルールを読む</p>
			</li>
			<li>
				<p>Step3</p>
				<p>ゲームのプレイ方法を選択</p>
			</li>
		</ul>
	</section>
	<section id="games">
		<h1 class="section-title">Games</h1>
		<nav>
			<ul class="game-list">
				<li>
					<a href={TICTACTOE_ORIGIN} rel="external" type="text/html">
						<img src={tictactoeImage} alt="tic-tac-toe" width="130px" height="130px" />
						<span>量子三目並べ</span>
					</a>
				</li>
				<li>
					<div class="coming-soon">
						<img src={shogiImage} alt="shogi" width="130px" height="130px" />
						<span>量子将棋</span>
					</div>
				</li>
				<li>
					<div class="coming-soon">
						<img src={goGameImage} alt="igo" width="130px" height="130px" />
						<span>量子囲碁</span>
					</div>
				</li>
			</ul>
		</nav>
	</section>
	<section id="play">
		<h1 class="play--title">さあ量子の世界へ...</h1>
		<a href={TICTACTOE_ORIGIN} rel="external" class="play--button">
			<span>Play</span>
		</a>
	</section>
</article>
<AppFooter bind:h={footerHeight} />

<style>
article {
	margin-top: var(--header-height);
	padding-bottom: 200px;
}

.hero {
	position: relative;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	justify-content: center;
	height: 100vh;
	min-height: 417px;
	background-color: var(--theme-color);
	overflow: hidden;

	& img {
		display: block;
		height: 100%;
		margin-right: 50px;
		position: absolute;
		z-index: 0;
	}

	& a {
		position: absolute;
		margin-top: 40vh;
		width: 250px;
		height: 50px;
		z-index: 1;

		display: flex;
		justify-content: center;
		align-items: center;
		background-color: var(--theme-color);
		border: 1px solid var(--theme-color);
		border-radius: 25px;
		box-sizing: border-box;
		box-shadow: 0px 0px 10px var(--theme-color);
		color: #fff;
		font-size: 24px;
		font-weight: bold;
		letter-spacing: 0.1em;
		transition-duration: 0.3s;
		&:hover {
			background-color: var(--theme-light-color);
			color: #fff;
			text-shadow: var(--theme-color) 0px 0px 10px;
		}

		& span {
			line-height: 1;
		}
	}
}

section {
	display: flex;
	align-items: center;
	justify-content: center;
	flex-direction: column;
	width: 100%;
	padding: var(--header-height) 0;
	scroll-margin-top: var(--header-height);
	color: var(--text-color);

	& p {
		max-width: var(--contents-width-text);
		margin: 16px;
		line-height: 1.5;
	}
}

.section-title {
	margin-top: 0;
	font-weight: bold;
	font-size: 32px;
	position: relative;
	color: var(--theme-color);

	&::after {
		content: '';
		display: block;
		position: absolute;
		left: 50%;
		transform: translate(-50%);
		bottom: -10px;
		width: 30px;
		height: 5px;
		background-color: var(--theme-color);
	}
}

.playflow {
	list-style-type: none;
	& li > p:first-child {
		font-weight: bold;
		color: var(--theme-color);
		margin-left: 0;
	}
}

.game-list {
	display: flex;
	align-items: center;
	justify-content: space-around;
	flex-wrap: wrap;
	max-width: var(--contents-width);
	list-style: none;
	padding: 0;
	margin: 0;

	& li {
		list-style-type: none;
		margin: 16px;
		box-sizing: border-box;
		--card-bg-color: #f4f0f0;
		--card-bg-color-rgb: 244, 240, 240;
		--card-bg-color-hover: #f6f2f2;

		& a,
		& .coming-soon {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: space-around;
			width: 180px;
			height: 250px;

			& img {
				margin: 16px 16px 0;
			}
			& span {
				margin: 0 0 16px;
				font-weight: bold;
			}
		}

		& a {
			background-color: var(--card-bg-color);
			color: var(--theme-color);
			box-sizing: border-box;

			&:hover {
				background-color: var(--card-bg-color-hover);
				border: 2px solid var(--theme-light-color);
			}
		}

		& .coming-soon {
			position: relative;
			background-color: rgba(var(--card-bg-color-rgb), 0.6);
			color: rgba(var(--theme-color-rgb), 0.8);

			&::after {
				content: 'coming soon';
				position: absolute;
				top: 100px;
				text-align: center;
				font-size: 24px;
				font-weight: bold;
				color: rgba(var(--theme-color-rgb), 0.9);
				z-index: 1;
			}
		}
	}
}

.play--title {
	margin-top: 16px;
	font-size: 24px;
	color: inherit;
	&::after {
		display: none;
	}
}
.play--button {
	box-sizing: border-box;
	margin: 16px;
	height: 48px;
	width: 180px;
	display: flex;
	justify-content: center;
	align-items: center;
	background-color: var(--theme-color);
	border-radius: 10px;
	font-size: 24px;
	font-weight: bold;
	text-align: center;
	color: #ffffff;

	&:hover {
		background-color: var(--theme-light-color);
	}
}
</style>
