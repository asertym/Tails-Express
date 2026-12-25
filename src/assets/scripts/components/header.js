import { lockPage, unlockPage } from "Models/locker";

export default (element) => {
	function init() {
		scrollAnimation();
		addListeners();
	}

	const elements = {
		buttonOpen: element.querySelector(".js-nav-open"),
		buttonClose: element.querySelector(".js-nav-close"),
		navigation: element.querySelector(".js-navigation"),
		dimmer: element.querySelector(".js-nav-dimmer"),
		logo: element.querySelector(".js-nav-logo"),
	};

	function addListeners() {
		elements.buttonOpen.addEventListener("click", toggleMenu);
		elements.buttonClose.addEventListener("click", toggleMenu);
		elements.dimmer.addEventListener("click", toggleMenu);
		window.addEventListener("scroll", scrollAnimation);
	}

	function toggleMenu() {
		elements.navigation.classList.toggle("active");
		elements.dimmer.classList.toggle("active");
		if (elements.navigation.classList.contains("active")) {
			lockPage();
		} else {
			unlockPage();
		}
	}

	// hide and show on scroll
	function scrollAnimation() {
		if (window.scrollY > 0) {
			element.style.paddingTop = "1rem";
			element.style.paddingBottom = "1rem";
			elements.logo.style.height = "2.55rem";
		} else {
			element.style.paddingTop = "1.5rem";
			element.style.paddingBottom = "1.5rem";
			elements.logo.style.height = "2.8rem";
		}
	}

	init();
};
