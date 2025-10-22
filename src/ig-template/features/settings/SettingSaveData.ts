import type { SettingId } from "@/ig-template/features/settings/SettingId";
import type { SettingsValue } from "@/ig-template/features/settings/SettingsValueType";
import type { SaveData } from "@/ig-template/tools/saving/SaveData";

export interface SettingSaveData extends SaveData {
	id: SettingId;
	value: SettingsValue;
}
