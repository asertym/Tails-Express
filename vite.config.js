import vituum from "vituum";
import tailwindcss from "@vituum/vite-plugin-tailwindcss";
import twig from "@vituum/vite-plugin-twig";
import postcss from "@vituum/vite-plugin-postcss";
import path from "path";

const scriptsPath = "src/assets/scripts";

export default {
	plugins: [
		vituum(),
		tailwindcss(),
		postcss(),
		// dynamicImport(),
		twig({
			globals: {
				tails: {
					images: "/src/assets/images",
					icons: "/src/assets/icons",
					styles: "/src/assets/styles",
					scripts: "/src/assets/scripts",

					gtag: '',

					website_title: "",
					website_link: "",
				},
			},
			namespaces: {
				fonts: "./src/assets/fonts",
				icons: "./src/assets/icons",
				images: "./src/assets/images",
				styles: "./src/assets/styles",
				scripts: "./src/assets/scripts",
				data: "./src/data",
				components: "./src/includes/components",
				modules: "./src/includes/modules",
				layouts: "./src/layouts",
				pages: "./src/pages",
				partials: "./src/partials",
			},
		}),
	],
	resolve: {
		alias: {
			"@": "/src",
			Scripts: path.resolve(process.cwd(), scriptsPath),
			Models: path.resolve(process.cwd(), scriptsPath + "/models"),
			Components: path.resolve(process.cwd(), scriptsPath + "/components"),
			Base: path.resolve(process.cwd(), scriptsPath + "/base"),
			Store: path.resolve(process.cwd(), scriptsPath + "/store"),
		},
	},
	build: {
		rollupOptions: {
			input: [
				"./src/assets/scripts/**/*.{js,ts,mjs}",
				"./src/pages/**/*.twig",
			],
		},
		server: {
			port: 3030,
			host: true,
		},
	},
};
