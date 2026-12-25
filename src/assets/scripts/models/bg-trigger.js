import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function bgTrigger() {
	gsap.registerPlugin(ScrollTrigger);

	function init() {
		initTrigger();
	}

	const elements = {
		selector: document.querySelectorAll(".js-bg-trigger"),
		page: document.querySelector(".page"),
	};

	function initTrigger() {
		elements.selector.forEach((el) => {
			const color = el.dataset.color;
			gsap.to(el, {
				scrollTrigger: {
					start: "center center",
					trigger: el,
					once: false,
					onEnter: () => {
						console.log(el);
						if (color) {
							elements.page.style.backgroundColor = color;
						} else {
							elements.page.style.backgroundColor = "var(--color-98w)";
						}
					},
					onEnterBack: () => {
						console.log(el);
						if (color) {
							elements.page.style.backgroundColor = color;
						} else {
							elements.page.style.backgroundColor = "var(--color-98w)";
						}
					},
				},
			});
		});
	}

	init();
}
