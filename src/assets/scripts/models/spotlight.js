export default function spotlight() {
	function init() {
		initSpotlight();
	}

	function initSpotlight() {
		let spotlight = document.querySelectorAll(".js-spotlight");
		spotlight.forEach((el) => {
			let inner = el.querySelector(".js-spotlight-inner");

			el.addEventListener("mousemove", (e) => {
				let rect = e.target.getBoundingClientRect();
				let posX = (e.clientX - (rect.left + rect.width / 2)) / 20;
				let posY = (e.clientY - (rect.top + rect.height / 2)) / 20;

				el.style.transform = `translate3d(${posX}px, ${posY}px, 0px)`;
				inner.style.transform = `translate3d(${-posX}px, ${-posY}px, 0px) scale(1.03)`;
			});

			el.addEventListener("mouseleave", () => {
				el.style.transform = `translate3d(0px, 0px, 0px)`;
				inner.style.transform = `translate3d(0px, 0px, 0px) scale(1)`;
			});
		});
	}

	init();
}
