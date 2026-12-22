import type { InventorySlotSaveData } from "./InventorySlotSaveData";
import type { SaveData } from "../../tools/saving/SaveData";

export interface InventorySaveData extends SaveData {
	slots: InventorySlotSaveData[];
}
