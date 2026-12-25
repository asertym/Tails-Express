const states = {
	isLocked: "is-locked",
};

const body = document.body;
const documentElement = document.documentElement;

let locked = false;

export function lockPage() {
	if (locked) {
		return false;
	}
	locked = true;
	body.style.overflow = "hidden";
	documentElement.classList.add(states.isLocked);
}

export function unlockPage() {
	if (!locked) {
		return false;
	}
	body.style.overflow = "visible";
	documentElement.classList.remove(states.isLocked);
	locked = false;
}
