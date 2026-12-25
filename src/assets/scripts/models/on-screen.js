import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function onScreen() {
	gsap.registerPlugin(ScrollTrigger);

	function init() {
		initOnScreen();
		addListeners();
	}

	const elements = {
		selector: document.querySelectorAll(".js-on-screen"),
	};

	function addListeners() {
		window.addEventListener("load", refreshTrigger);
	}

	function initOnScreen() {
		elements.selector.forEach((el) => {
			// el.style.background = "#FF0000";
			const delay = el.dataset.delay ? Number(el.dataset.delay) : null;
			gsap.to(el, {
				scrollTrigger: {
					start: "top bottom",
					trigger: el,
					once: false,
					markers: false,
					onEnter: () => {
						if (delay) {
							setTimeout(() => {
								el.classList.add("is-on-screen");
							}, delay);
						} else {
							el.classList.add("is-on-screen");
						}
					},
					onLeaveBack: () => {
						el.classList.remove("is-on-screen");
					},
					// markers: true,
				},
			});
		});
	}

	function refreshTrigger() {
		ScrollTrigger.refresh();
	}

	init();
}
