import type { InventorySlotSaveData } from "@/ig-template/features/inventory/InventorySlotSaveData";
import type { SaveData } from "@/ig-template/tools/saving/SaveData";

export interface InventorySaveData extends SaveData {
	slots: InventorySlotSaveData[];
}
