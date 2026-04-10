// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightBlog from 'starlight-blog';

// https://astro.build/config
export default defineConfig({
	site: 'https://debop.github.io',
	base: '/debop-blog',
	integrations: [
		starlight({
			title: "debop's tech blog",
			description: 'Kotlin, JVM backend, bluetape4k 라이브러리 기술 블로그',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/debop' },
			],
			plugins: [
				starlightBlog({
					title: 'Blog',
					authors: {
						debop: {
							name: 'Sunghyouk Bae (debop)',
							title: 'JVM Backend Engineer',
							url: 'https://github.com/debop',
							picture: 'https://github.com/debop.png',
						},
					},
				}),
			],
			sidebar: [
				{
					label: 'bluetape4k',
					items: [
						{ label: '소개', slug: 'bluetape4k/intro' },
						{ label: '모듈 목록', slug: 'bluetape4k/modules' },
						{
							label: 'Exposed',
							autogenerate: { directory: 'bluetape4k/exposed' },
						},
						{
							label: 'Coroutines',
							autogenerate: { directory: 'bluetape4k/coroutines' },
						},
						{
							label: 'Infra',
							autogenerate: { directory: 'bluetape4k/infra' },
						},
					],
				},
				{
					label: '가이드',
					autogenerate: { directory: 'guides' },
				},
			],
			customCss: ['./src/styles/custom.css'],
		}),
	],
});
