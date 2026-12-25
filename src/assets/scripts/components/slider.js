import Swiper from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { dispatch, listen } from "Models/utils/event-bus";
import { breakpoints, currentlyActiveBreakpoints } from "Models/breakpoints";
// import generateIcon from "Models/icon";

export default function slider(element) {
	Swiper.use([Pagination, Navigation, Autoplay]);
	let slider;
	let DOMPrepared = false;

	const baseSliderSettings = {
		slidesPerView: "auto",
		autoHeight: true,
		navigation: false,
		navigationContained: false,
		pagination: false,
		scrollbar: false,
		watchSlidesProgress: true,
		watchSlidesVisibility: true,
		watchOverflow: true,
		centerInsufficientSlides: true,
		spaceBetween: 0,
		breakpoints: false, // responsive options, i.e.: {"tablet": {"slidesPerView": 3}}
		until: false, // deactivate slider on screens larger than this breakpoint
		from: false, // deactivate slider on screens smaller than this breakpoint
		paginationType: "bullets", // either bullets, fraction
		controlling: false, // name of the slider to remote control
		name: null, // name to identify slider (i.e. to allow remote control)
		updateOnEvent: null, // init listener to this event to update slider
		initialSlide: 0, // init listener to this event to update slider
		navigationIcon: "arrow",
		keyboard: false,
		loop: false,
	};

	const customSliderSettings = JSON.parse(element.dataset.sliderSettings);

	const sliderSettings = {
		...baseSliderSettings,
		...customSliderSettings,
	};

	const hasMultipleSlides = element.children.length > 1;

	let activeBreakpoints = currentlyActiveBreakpoints;

	let controlledSwiper;

	function init() {
		if (hasMultipleSlides) {
			addResizeListener();
			if (sliderSettings.until || sliderSettings.from) {
				toggleSlider();
			} else {
				initSwiper();
			}
		} else {
			setTimeout(() => {
				dispatch("playVideoInSlider", {
					element,
				});
			}, 10);
		}

		listen("slider-slide-to", sliderSlideTo);
		listen("slide-to-start", slideToStart);
	}

	function initSwiper() {
		if (slider !== undefined) return;

		if (!DOMPrepared) {
			prepareDOM();
		}

		let navigationPrevEl;
		let navigationNextEl;

		// navigation
		if (sliderSettings.navigation) {
			navigationPrevEl = element.querySelectorAll(".swiper-button-prev")[0];
			navigationNextEl = element.querySelectorAll(".swiper-button-next")[0];
			sliderSettings.navigation = {};
			sliderSettings.navigation.prevEl = navigationPrevEl;
			sliderSettings.navigation.nextEl = navigationNextEl;
		}

		// pagination

		if (sliderSettings.pagination) {
			sliderSettings.pagination = {
				el: element.querySelectorAll(".swiper-pagination")[0],
				clickable: true,
				type: sliderSettings.paginationType,
				renderBullet: null,
			};

			if (customSliderSettings.pagination.paginationType === "numbers") {
				sliderSettings.pagination.dynamicBullets = true;
				sliderSettings.pagination.dynamicMainBullets = 5;

				sliderSettings.pagination.renderBullet = function (index, className) {
					return (
						'<span class="' + className + ' copy">' + (index + 1) + "</span>"
					);
				};
			}
		}

		// scrollbar
		if (sliderSettings.scrollbar) {
			if (typeof sliderSettings.scrollbar !== "object") {
				sliderSettings.scrollbar = {};
			}
			sliderSettings.scrollbar.el =
				element.querySelectorAll(".swiper-scrollbar")[0];
		}

		// breakpoints
		if (sliderSettings.breakpoints) {
			const breakpointsConfig = {};
			for (const [key, value] of Object.entries(sliderSettings.breakpoints)) {
				breakpointsConfig[breakpoints[key]] = value;
			}
			sliderSettings.breakpoints = breakpointsConfig;
		}

		// controller
		if (sliderSettings.controlling) {
			if (controlledSwiper === undefined) {
				listen("sliderInitialized", (payload) => {
					enableRemoteControl(payload);
				});
			} else {
				sliderSettings.controller = {
					control: controlledSwiper,
				};
			}
		}

		addLazyLoadingListeners();

		sliderSettings.on = {
			init: () => {
				setTimeout(() => {
					dispatch("sliderInitialized", {
						element,
						name: sliderSettings.name,
						slider,
					});
				}, 10);
			},
			slideChange: () => {
				dispatch("slideChange", {
					element: element,
					index: slider ? slider.activeIndex : 0,
				});
			},
			slideChangeTransitionEnd: () => {
				dispatch("slideChangeEnd", {
					element,
				});
			},
		};

		if (sliderSettings.updateOnEvent) {
			listen(sliderSettings.updateOnEvent, updateSwiper);
		}

		slider = new Swiper(element, sliderSettings);
	}

	function prepareDOM() {
		element.classList.add("swiper-container");
		if (element.querySelectorAll(".swiper-wrapper").length === 0) {
			const slides = element.children;
			const wrapper = document.createElement("div");
			wrapper.classList.add("swiper-wrapper");
			[...slides].forEach((slide) => {
				slide.classList.add("swiper-slide");
				wrapper.appendChild(slide);
			});
			element.appendChild(wrapper);
		}

		if (sliderSettings.pagination || sliderSettings.navigation) {
			const navigationElement = document
				.createRange()
				.createContextualFragment(createNavigation());
			element.appendChild(navigationElement);
		}

		if (sliderSettings.scrollbar) {
			const scrollbarEl = document.createElement("div");
			scrollbarEl.classList.add("swiper-scrollbar");
			element.appendChild(scrollbarEl);
		}

		DOMPrepared = true;
	}

	function createNavigation() {
		return `
			<div class="slider-navigation">
				${sliderSettings.navigationContained ? `<div class="container">` : ""}
					${
						sliderSettings.navigation
							? `<div class="swiper-button-prev"><i class="bx bxs-left-arrow-circle"></i></div>`
							: ""
					}
					${
						sliderSettings.navigation
							? `<div class="swiper-button-next"><div class="swiper-button-prev"><i class="bx bxs-right-arrow-circle"></i></div></div>`
							: ""
					}
				${sliderSettings.navigationContained ? `</div>` : ""}
			</div>
			<div class="slider-pagination">
				${
					sliderSettings.pagination
						? '<div class="swiper-pagination slider-pagination"></div>'
						: ""
				}
			</div>
		`;
	}

	function addResizeListener() {
		listen("active-breakpoints-change", (e) => {
			activeBreakpoints = e.detail;
			toggleSlider();
		});
	}

	function toggleSlider() {
		if (sliderSettings.until && activeBreakpoints.length) {
			if (activeBreakpoints.indexOf(sliderSettings.until) < 0) {
				initSwiper();
				slider.update();
			} else {
				destroySwiper();
			}
		}
		if (sliderSettings.from && activeBreakpoints.length) {
			if (activeBreakpoints.indexOf(sliderSettings.from) > 0) {
				initSwiper();
				slider.update();
			} else {
				destroySwiper();
			}
		}
	}

	function destroySwiper() {
		if (slider !== undefined) {
			unprepareDOM();
			slider.destroy();
			slider = undefined;
			removeLazyLoadingListeners();
		}
	}

	function resetSwiper() {
		if (slider !== undefined) {
			slider.destroy();
			slider = undefined;
		}
		initSwiper();
	}

	function updateSwiper() {
		if (slider !== undefined) {
			setTimeout(() => {
				slider.update();
				slider.navigation.update();
				slider.pagination.update();
			}, 10);
		}
	}

	function unprepareDOM() {
		element.classList.remove(".swiper-container");
		const wrapper = element.querySelectorAll(".swiper-wrapper")[0];
		const navigation = element.querySelectorAll(".slider-navigation")[0];
		const slides = wrapper.querySelectorAll(
			".swiper-slide:not(.swiper-slide-duplicate)"
		);
		element.removeChild(wrapper);

		if (navigation) {
			element.removeChild(navigation);
		}

		[...slides].forEach((slide) => {
			slide.classList.remove("swiper-slide");
			element.appendChild(slide);
		});

		DOMPrepared = false;
	}

	function enableRemoteControl(payload) {
		if (payload.name === sliderSettings.controlling) {
			controlledSwiper = payload.slider;
			resetSwiper();
		}
	}

	function addLazyLoadingListeners() {
		element.addEventListener("lazyloaded", imageLazyLoadedHandler);
	}

	function removeLazyLoadingListeners() {
		element.removeEventListener("lazyloaded", imageLazyLoadedHandler);
	}

	function imageLazyLoadedHandler() {
		slider.update();
	}

	function sliderSlideTo(payload) {
		if (
			payload.detail.target &&
			element.classList.contains(payload.detail.target)
		) {
			console.log(payload.detail.target);
			slider.slideTo(payload.detail.slideToIndex);
		}
	}

	function slideToStart() {
		slider.slideTo(0);
	}

	init();
}
