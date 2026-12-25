module.exports = {
	content: ["./src/**/*.{twig,vue,js,jsx,md,mdx}"],
	theme: {
		container: {
			center: false, // default: false
			padding: "2rem",
		},
		extend: {
			screens: {
				"3xl": "1608px",
			},
			colors: {
				primary: "#09BC8A",
				dark: "#030027",
				"98white": "#F9F9F9",
				"94white": "#F0F0F0",
				"86white": "#DBDBDB",
				"70white": "#B3B3B3",
				"38white": "#616161 ",
			},
		},
	},
	plugins: [
		require("@tailwindcss/forms"),
		require("@tailwindcss/aspect-ratio"),
	],
};
