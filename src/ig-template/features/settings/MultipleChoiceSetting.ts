import { Setting } from "./Setting";
import type { SettingId } from "./SettingId";
import type { SettingOption } from "./SettingOption";
import type { SettingsValue } from "./SettingsValueType";
import type { Requirement } from "../../tools/requirements/Requirement";

export class MultipleChoiceSetting extends Setting {
	constructor(
		id: SettingId,
		displayName: string,
		options: SettingOption[],
		defaultValue: SettingsValue,
		requirement?: Requirement,
	) {
		super(id, displayName, options, defaultValue, requirement);

		if (!this.validValue(this.defaultValue)) {
			throw new RangeError(
				`${this.defaultValue} is not a valid value for setting ${this.id}.`,
			);
		}
	}
}
