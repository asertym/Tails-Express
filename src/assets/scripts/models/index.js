import spotlight from "./spotlight";
import onScreen from "./on-screen";
import bgTrigger from "./bg-trigger";

export default function loadGlobalModels() {
	spotlight();
	onScreen();
	bgTrigger();
}
