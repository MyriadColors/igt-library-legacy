import type { KeyItemId } from "./KeyItemId";
import type { SaveData } from "../../tools/saving/SaveData";

export interface KeyItemSaveData extends SaveData {
	list: KeyItemId[];
}
