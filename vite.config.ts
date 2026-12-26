import { fileURLToPath, URL } from 'node:url';
import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	resolve: {
		alias: {
			$lib: fileURLToPath(new URL('./src/lib', import.meta.url))
		}
	},
	plugins: [
		tailwindcss(),
		mdsvex({ extensions: ['.md', '.svx'] }),
		sveltekit({
			extensions: ['.svelte', '.md', '.svx'],
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: '404.html',
				precompress: false,
				strict: true
			}),
			prerender: {
				entries: [
					'/',
					'/en',
					'/id',
					'/en/work',
					'/id/work',
					'/en/lab',
					'/id/lab',
					'/en/explore',
					'/id/explore',
					'/en/about',
					'/id/about',
					'/en/cv',
					'/id/cv',
					'/en/journal',
					'/id/journal',
					'/sitemap.xml',
					'/rss.xml'
				],
				handleHttpError: 'fail',
				handleUnseenRoutes: 'fail'
			}
		})
	]
});
