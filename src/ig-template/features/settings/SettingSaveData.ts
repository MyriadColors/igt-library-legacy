import type { SettingId } from "./SettingId";
import type { SettingsValue } from "./SettingsValueType";
import type { SaveData } from "../../tools/saving/SaveData";

export interface SettingSaveData extends SaveData {
	id: SettingId;
	value: SettingsValue;
}
