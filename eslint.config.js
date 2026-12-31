import { resolve } from 'node:path';
import eslintJs from '@eslint/js';
import { createNodeResolver, importX } from 'eslint-plugin-import-x';
import tsEslint from 'typescript-eslint';
import sveltePlugin from 'eslint-plugin-svelte';
import svelteParser from 'svelte-eslint-parser';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

const isProduction = () => process.env['NODE_ENV'] === 'production';
const arenaRoot = resolve(import.meta.dirname, 'apps/arena');

/** @type {import('eslint').Linter.Config['ignores']} */
const ignores = [
	'**/.svelte-kit/',
	'**/.vercel/', // adapter-vercel output dir
	'**/.vercel_build_output/', // old output dir
	'**/static/',
	'**/build/',
	'**/coverage/', // vitest coverage
	'**/vite.config.ts.timestamp*' // vite temp file
];

/** @type {import('eslint').Linter.Config[]} */
const commonConfig = [
	{ ignores },
	{
		linterOptions: {
			reportUnusedDisableDirectives: true
		}
	}
];

const defaultConfig = defineConfig({
	files: ['**/*.js', '**/*.ts', '**/*.svelte'],
	plugins: { 'import-x': importX },
	settings: {
		'import-x/resolver-next': [
			createNodeResolver({ extensions: ['.ts', '.js', '.svelte'], roots: [arenaRoot] })
		]
	},
	extends: [
		eslintJs.configs.recommended,
		...tsEslint.configs.strictTypeChecked,
		...tsEslint.configs.stylisticTypeChecked,
		prettierConfig
	],
	languageOptions: {
		parser: tsEslint.parser,
		parserOptions: {
			sourceType: 'module',
			ecmaVersion: 'latest',
			project: [
				'./tsconfig.eslint.json',
				'./packages/*/tsconfig.json',
				'./apps/*/tsconfig.json',
				'./apps/*/src/service-worker/tsconfig.json'
			],
			tsconfigRootDir: import.meta.dirname,
			extraFileExtensions: ['.svelte']
		},
		globals: {
			...globals.browser,
			...globals.es2021,
			...globals.node
		}
	},
	rules: {
		'no-console': isProduction() ? 'error' : 'off',

		eqeqeq: ['error', 'always', { null: 'ignore' }],
		'no-duplicate-imports': ['error', { includeExports: true }],
		'no-trailing-spaces': 'warn',
		'no-unused-expressions': 'error',
		'no-var': 'error',
		'prefer-const': 'error',

		'no-restricted-imports': [
			'error',
			{ patterns: [{ group: ['../*', 'src/lib/*'], message: 'use `#lib/*` instead' }] }
		],

		'@typescript-eslint/array-type': ['error', { default: 'array-simple' }],
		'@typescript-eslint/consistent-type-definitions': ['error', 'type'],
		'@typescript-eslint/consistent-type-exports': 'error',
		'@typescript-eslint/consistent-type-imports': 'error',
		'@typescript-eslint/explicit-function-return-type': 'error',
		'@typescript-eslint/explicit-member-accessibility': ['warn', { accessibility: 'no-public' }],
		// '@typescript-eslint/member-delimiter-style': 'warn',
		'@typescript-eslint/method-signature-style': 'error',
		camelcase: 'off',
		'@typescript-eslint/naming-convention': [
			'warn',
			{
				selector: 'default',
				format: ['camelCase'],
				leadingUnderscore: 'forbid',
				trailingUnderscore: 'forbid'
			},
			{
				selector: 'import',
				filter: { regex: '[0-9a-z]Image$', match: false },
				format: ['PascalCase']
			},
			{
				selector: 'variable',
				modifiers: ['global', 'const'],
				format: ['camelCase', 'UPPER_CASE']
			},
			{
				selector: 'parameter',
				modifiers: ['unused'],
				format: ['camelCase'],
				leadingUnderscore: 'require',
				trailingUnderscore: 'allow'
			},
			{
				selector: 'memberLike',
				modifiers: ['private'],
				format: ['camelCase'],
				leadingUnderscore: 'require'
			},
			{
				selector: 'memberLike',
				modifiers: ['protected'],
				format: ['camelCase'],
				leadingUnderscore: 'require'
			},
			{
				selector: 'typeLike',
				format: ['PascalCase']
			},
			{
				// for non-exported functions
				selector: 'function',
				modifiers: ['global'],
				format: ['camelCase'],
				leadingUnderscore: 'require'
			},
			{
				selector: 'function',
				modifiers: ['exported', 'global'],
				format: ['camelCase'],
				leadingUnderscore: 'forbid'
			},
			{
				// exception for QuantumTTT player names
				selector: 'property',
				filter: { regex: '^(X|Y)$', match: true },
				format: ['PascalCase']
			}
		],
		'@typescript-eslint/no-confusing-void-expression': [
			'error',
			{ ignoreVoidReturningFunctions: true }
		],
		'@typescript-eslint/no-import-type-side-effects': 'error',
		'@typescript-eslint/no-require-imports': 'error',
		'@typescript-eslint/no-unnecessary-qualifier': 'error',
		'@typescript-eslint/no-unsafe-unary-minus': 'error',
		'no-unused-vars': 'off',
		'@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
		'@typescript-eslint/no-useless-empty-export': 'error',
		'@typescript-eslint/prefer-enum-initializers': 'error',
		'@typescript-eslint/prefer-readonly': 'error',
		// '@typescript-eslint/prefer-readonly-parameter-types': 'error',
		'@typescript-eslint/prefer-regexp-exec': 'error',
		'@typescript-eslint/prefer-string-starts-ends-with': [
			'error',
			{ allowSingleElementEquality: 'always' }
		],
		'@typescript-eslint/promise-function-async': 'error',
		'@typescript-eslint/require-array-sort-compare': 'error',
		'@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
		'@typescript-eslint/switch-exhaustiveness-check': 'error',

		'@typescript-eslint/non-nullable-type-assertion-style': 'off'
	}
});

const gameLib = 'src/lib/games/quantum-tictactoe';
const gameConstants = 'src/lib/games/constants.ts';
const gameFiles = [`${gameLib}/**`, `${gameConstants}*`, 'src/routes/games/quantum-tictactoe/**'];

const portalZone = {
	target: 'src',
	from: gameFiles,
	// The combined app displays the game's GPL text on /licenses.
	except: [`${gameLib}/LICENSE[?]raw`],
	message: 'Keep Quantum Tic-Tac-Toe dependencies inside the game.'
};
const gameLogicZone = {
	target: 'src',
	from: ['src/lib/**/*.svelte*', 'src/routes/**', '../../packages/ui/**'],
	message: 'Game logic must not import UI components or routes.'
};

const dependencyConfig = defineConfig({
	basePath: arenaRoot,
	files: ['src/**'],
	extends: [
		{
			ignores: gameFiles,
			rules: {
				'import-x/no-restricted-paths': ['error', { basePath: arenaRoot, zones: [portalZone] }]
			}
		},
		{
			files: [`${gameLib}/**/*.{js,ts}`, gameConstants],
			rules: {
				'import-x/no-restricted-paths': ['error', { basePath: arenaRoot, zones: [gameLogicZone] }]
			}
		}
	]
});

const packageImportPatterns = [
	{
		// Escape a leading # in gitignore-style patterns.
		group: ['../*', 'src/lib/*', '\\#lib/*', '$lib/*', '$app/*', '@sveltejs/kit', '@qgame/arena'],
		message: 'Keep packages independent of the app and SvelteKit.'
	}
];

const packageConfig = defineConfig(
	{
		files: ['packages/**/*.{js,ts,svelte}'],
		rules: {
			'import-x/no-restricted-paths': [
				'error',
				{
					basePath: import.meta.dirname,
					zones: [
						{ target: 'packages', from: 'apps', message: 'Packages must not import apps.' },
						{
							target: 'packages/shared',
							from: 'packages/ui',
							message: 'Keep shared independent of UI.'
						}
					]
				}
			],
			'no-restricted-imports': ['error', { patterns: packageImportPatterns }]
		}
	},
	{
		files: ['packages/shared/**/*.{js,ts}'],
		rules: {
			'no-restricted-imports': [
				'error',
				{
					patterns: [
						...packageImportPatterns,
						{ group: ['svelte'], message: 'Keep shared independent of Svelte.' }
					]
				}
			]
		}
	}
);

const svelteConfig = defineConfig({
	files: ['**/*.svelte'],
	extends: [...sveltePlugin.configs.recommended, ...sveltePlugin.configs.prettier],
	languageOptions: {
		parser: svelteParser,
		parserOptions: {
			parser: tsEslint.parser
		}
	},
	/** @type {import('eslint').Linter.RulesRecord} */
	rules: {
		'svelte/no-reactive-reassign': ['error', { props: true }],
		'svelte/block-lang': ['error', { script: 'ts', style: ['css', null] }],
		'svelte/no-inline-styles': 'off',
		'svelte/no-unused-class-name': 'warn',
		'svelte/no-useless-mustaches': 'warn',
		'svelte/require-optimized-style-attribute': 'warn',
		'svelte/sort-attributes': 'off',
		'svelte/experimental-require-slot-types': 'off',
		'svelte/experimental-require-strict-events': 'off',
		'no-trailing-spaces': 'off',
		'svelte/no-trailing-spaces': ['warn', { skipBlankLines: false, ignoreComments: false }]
	}
});

/** @type {import('eslint').Linter.Config} */
const svelteSvgConfig = {
	files: ['**/*.svg.svelte'],
	rules: { 'svelte/require-optimized-style-attribute': 'off' }
};

/** @type {import('eslint').Linter.Config} */
const anyConfigConfig = {
	files: ['**/*.config.*'],
	rules: {
		'@typescript-eslint/explicit-function-return-type': 'off',
		'@typescript-eslint/naming-convention': 'off'
	}
};

export default [
	...defaultConfig,
	...dependencyConfig,
	...packageConfig,
	...svelteConfig,
	{
		files: ['packages/ui/**/*.svelte'],
		rules: {
			// Apps resolve their own routes before passing URLs to these components.
			'svelte/no-navigation-without-resolve': 'off',
			// A single $props() declaration can mix bindable and read-only props.
			'prefer-const': ['error', { destructuring: 'all' }]
		}
	},
	svelteSvgConfig,
	anyConfigConfig,
	...commonConfig
];
