import type { SettingSaveData } from "@/ig-template/features/settings/SettingSaveData";
import type { SaveData } from "@/ig-template/tools/saving/SaveData";

export interface SettingsSaveData extends SaveData {
	list: SettingSaveData[];
}
