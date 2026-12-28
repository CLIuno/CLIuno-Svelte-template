import adapter from '@sveltejs/adapter-node';
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			preprocess: vitePreprocess(),
			// See https://svelte.dev/docs/kit/adapters for other deployment targets.
			adapter: adapter(),
			// SvelteKit 3 no longer defines $lib itself; shadcn-svelte and `cliuno make:*` emit it.
			alias: { $lib: 'src/lib' }
		}),
		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			emitTsDeclarations: true,
			strategy: ['url', 'cookie', 'baseLocale']
		})
	],

	test: {
		include: ['src/**/*.{test,spec}.{js,ts}']
	}
});
