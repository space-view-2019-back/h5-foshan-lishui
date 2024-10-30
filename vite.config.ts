import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [vue(), visualizer({ open: true, brotliSize: true, filename: 'report.html' })],
	define: {
		__VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
		// 你可以根据需要定义其他特性标志
	},
	server: {
		host: '0.0.0.0',
		https: false,
		port: 8002,
		proxy: {
			//   '^/baseApi': {
			//     target: 'http://localhost:2307',
			//     changeOrigin: true,
			//     rewrite: (path) => path.replace(/^\/baseApi/, ''),
			//   },
			// '/eepfs': {
			// 	target: 'http://183.238.194.83:9002/',
			// 	changeOrigin: true,
			// },
			// '/bd': {
			// 	target: 'http://183.238.194.83:9002/bd/',
			// 	changeOrigin: true,
			// 	rewrite: (path) => path.replace(/^\/bd/, ''),
			// },
			'/arcgis': {
				target: 'http://map.geoq.cn/',
				changeOrigin: true,
			},
			// '/wms': 'http://116.205.233.38:8080/geoserver/foshan/wms',
			'/api': 'http://qijiang.gisfinal.com/',
		},
	},
	resolve: {
		alias: {
			'@': resolve(__dirname, '.', 'src'),
		},
	},
	build: {
		minify: 'terser',
		terserOptions: {
			compress: {
				//生产环境时移除console
				drop_console: true,
				drop_debugger: true,
			},
		},
		// 指定输出路径，默认'dist'
		outDir: 'dist',
		// 指定生成静态资源的存放路径(相对于build.outDir)
		assetsDir: 'assets',
		rollupOptions: {
			output: {
				manualChunks(id) {
					// 分包
					if (id.includes('node_modules')) {
						return id.toString().split('node_modules/')[1].split('/')[0].toString()
					}
				},
				entryFileNames: `assets/[name].[hash].${new Date().getTime()}.js`,
			},
		},
	},
})
