import type { SettingsValue } from "@/ig-template/features/settings/SettingsValueType";
import { NoRequirement } from "@/ig-template/tools/requirements/NoRequirement";
import type { Requirement } from "@/ig-template/tools/requirements/Requirement";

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
