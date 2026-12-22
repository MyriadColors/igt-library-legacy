import type { SettingsValue } from "./SettingsValueType";
import { NoRequirement } from "../../tools/requirements/NoRequirement";
import type { Requirement } from "../../tools/requirements/Requirement";

export class SettingOption {
	displayText: string;
	value: SettingsValue;

	requirement: Requirement;

	constructor(
		displayText: string,
		value: SettingsValue,
		requirement: Requirement = new NoRequirement(),
	) {
		this.displayText = displayText;
		this.value = value;
		this.requirement = requirement;
	}

	get canAccess(): boolean {
		return this.requirement.isCompleted;
	}
}
