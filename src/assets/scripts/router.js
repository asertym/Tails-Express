import Twig from "twig";
import componentLoader from "./loader";

export default function twigRouter() {
	// Define routes with corresponding Twig templates
	function init() {
		initRouter();
	}

	const routes = {
		"/": "index",
		"/about": "about",
		"/services": "services",
		"/contact": "contact",
		"/404": "404",
	};

	// Function to load a page based on the route
	async function loadPage(route) {
		const templatePath = routes[route] || routes["/404"]; // Default to 404 if route not found
		// fade out here
		try {
			const response = await fetch(`${templatePath}`); // Fetch the Twig template file
			if (!response.ok) {
				throw new Error(`Network response was not ok: ${response.statusText}`);
			}
			const templateData = await response.text();
			const template = Twig.twig({ data: templateData });
			document.getElementById("app").innerHTML = template.render();
			initRouter();
			//fade in here
			window.scrollTo({
				top: 0,
				behavior: "smooth",
			});
		} catch (error) {
			console.error("Failed to load the page:", error); // Log any errors to the console
			document.getElementById("app").innerHTML =
				"<p>Error loading page. Please try again later.</p>";
		}
	}

	// Function to handle route changes
	function handleRoute() {
		const path = window.location.pathname; // Get the current path
		loadPage(path); // Load the page based on the current path
	}

	// Event listener for browser navigation events (back/forward)
	window.addEventListener("popstate", handleRoute);

	function initRouter() {
		document.querySelectorAll(".js-route").forEach((anchor) => {
			anchor.addEventListener("click", (event) => {
				event.preventDefault();
				const path = anchor.getAttribute("data-href"); // Get the href attribute (path)
				window.history.pushState({}, path, window.location.origin + path); // Update browser history
				handleRoute(); // Handle the route change
			});
		});
		componentLoader();
		// handleRoute(); // Handle the initial route
	}

	init();
}
