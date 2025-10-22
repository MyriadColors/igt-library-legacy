import type { KeyItemId } from "@/ig-template/features/key-items/KeyItemId";
import type { SaveData } from "@/ig-template/tools/saving/SaveData";

export interface KeyItemSaveData extends SaveData {
	list: KeyItemId[];
}
