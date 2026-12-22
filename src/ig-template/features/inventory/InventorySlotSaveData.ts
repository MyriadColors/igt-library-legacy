import type { ItemId } from "../items/ItemId";

export interface InventorySlotSaveData {
	id: ItemId;
	amount: number;
	data: Record<string, unknown>;
}
