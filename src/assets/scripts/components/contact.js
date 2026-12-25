import ValidForm from "@pageclip/valid-form";

export default (element) => {
	function init() {
		initValidation();
		addListeners();
	}

	const elements = {
		form: element.tagName === "form" ? element : element.querySelector("form"),
		submit: element.querySelector("button[type=submit]"),
	};

	function addListeners() {
		elements.form.addEventListener("submit", function (e) {
			e.preventDefault();
			submitForm();
		});
	}

	function initValidation() {
		ValidForm(elements.form, {
			invalidClass: "is-field-error",
			validationErrorClass: "input-wrapper__submessage",
			errorPlacement: "after",
		});
	}

	function submitForm() {
		const formData = new FormData(elements.form);
		fetch("/", {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams(formData).toString(),
		})
			.then(showSuccess())
			.catch((error) => showError(error));
	}

	function showSuccess() {
		elements.form.remove();
		element.classList.add("is-success");
	}

	function showError(error) {
		backendError: element.querySelector(".js-form__backend-error");
	}

	init();
};
