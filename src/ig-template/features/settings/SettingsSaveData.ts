import type { SettingSaveData } from "./SettingSaveData";
import type { SaveData } from "../../tools/saving/SaveData";

export interface SettingsSaveData extends SaveData {
	list: SettingSaveData[];
}
