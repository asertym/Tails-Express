import { sample } from "lodash";

export default (element) => {
	function init() {
		injectString();
	}

	function injectString() {
		const dataArrayString = element.getAttribute("data-array");

		let dataArray = dataArrayString.split(",");
		const randomItem = sample(dataArray);

		if (randomItem !== undefined) {
			element.innerHTML = randomItem.toString();
		} else {
			console.error("Error: Empty array provided.");
		}
	}

	init();
};
