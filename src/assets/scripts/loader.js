import loadGlobalModels from "./models";

export default function componentLoader() {
	loadGlobalModels();
	const components = document.querySelectorAll("[data-component]");
	components.forEach(async (element) => {
		const componentName = element.getAttribute("data-component");
		try {
			const module = await import(`./components/${componentName}.js`);
			// console.log(componentName);
			module.default(element);
			if (import.meta.hot) {
				import.meta.hot.accept();
				import.meta.hot.dispose();
			}
		} catch (error) {
			console.error(`Failed to load component: ${componentName}`, error);
		}
	});
}
