import gsap from "gsap/gsap-core";
export default (element) => {
	function init() {
		scrollAnimation();
	}

	const elements = {
		image: element.querySelector(".image"),
	};

	function scrollAnimation() {
		gsap.to(elements.image, {
			objectPosition: `50% 50%`,
			maxHeight: "60vh",
			ease: "none",
			scrollTrigger: {
				trigger: element,
				start: "top top",
				end: "bottom top",
				scrub: true,
			},
		});
	}

	init();
};
