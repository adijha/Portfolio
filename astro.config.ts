import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

// Kept out of the sitemap: a private dashboard, plus notes and bookmarks, which the site doesn't link to.
const HIDDEN_SECTIONS = ['/daily/', '/notes/', '/bookmarks/']

export default defineConfig({
	site: 'https://adijha.com',
	output: 'static',
	prefetch: true,
	compressHTML: true,
	integrations: [
		sitemap({
			filter: (page) => {
				const { pathname } = new URL(page)
				return !HIDDEN_SECTIONS.some((section) => pathname.startsWith(section))
			},
		}),
	],
})
