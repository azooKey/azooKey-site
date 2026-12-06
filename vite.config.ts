import { fileURLToPath, URL } from "node:url";

import type { UserConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import vueDevTools from "vite-plugin-vue-devtools";
import tsconfigPaths from "vite-tsconfig-paths";
import type { ViteSSGOptions } from "vite-ssg";

// https://vitejs.dev/config/
const config: UserConfig & { ssgOptions: ViteSSGOptions } = {
	plugins: [tsconfigPaths(), vue(), vueJsx(), vueDevTools()],
	ssgOptions: {
		onPageRendered(path, html) {
			if (path === "/iOS") {
				return html.replace(
					"<head>",
					'<head><noscript><meta http-equiv="refresh" content="0; url=/"></noscript>',
				);
			}
			return html;
		},
	},
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
};

export default config;
