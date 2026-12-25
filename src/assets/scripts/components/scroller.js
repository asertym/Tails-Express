export default (element) => {
	function init() {
		if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			addAnimation();
		}
	}

	// scroller for clients section
	function addAnimation() {
		element.setAttribute("data-animated", true);

		const scrollerInner = element.querySelector(".clients__inner");
		const scrollerContent = Array.from(scrollerInner.children);

		scrollerContent.forEach((item) => {
			const dup = item.cloneNode(true);
			dup.setAttribute("aria-hidden", true);
			scrollerInner.appendChild(dup);
		});
	}

	init();
};
