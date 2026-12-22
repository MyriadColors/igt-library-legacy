import type { DeveloperPanelTab } from "./DeveloperPanelTab";

export class DeveloperPanel {
	tabs: DeveloperPanelTab[];

	constructor(tabs: DeveloperPanelTab[]) {
		this.tabs = tabs;
	}
}
