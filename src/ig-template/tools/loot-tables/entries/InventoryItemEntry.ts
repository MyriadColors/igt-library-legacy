import type { IgtInventory } from "@/ig-template/features/inventory/IgtInventory";
import type { AbstractItem } from "@/ig-template/features/items/AbstractItem";
import { IgtLootEntry } from "@/ig-template/tools/loot-tables/entries/IgtLootEntry";
import { InventoryItemLoot } from "@/ig-template/tools/loot-tables/rewards/InventoryItemLoot";
import { IntRange } from "@/ig-template/tools/probability/IntRange";
import { NoRequirement } from "@/ig-template/tools/requirements/NoRequirement";
import type { Requirement } from "@/ig-template/tools/requirements/Requirement";

export class InventoryItemEntry extends IgtLootEntry {
	_inventory: IgtInventory;
	item: AbstractItem;

	constructor(
		item: AbstractItem,
		inventory: IgtInventory,
		weight: number = 1,
		amount: IntRange = new IntRange(1, 1),
		requirement: Requirement = new NoRequirement(),
	) {
		super(weight, amount, requirement);
		this.item = item;
		this._inventory = inventory;
	}

	getLoot(): InventoryItemLoot[] {
		if (!this.canGet()) {
			console.warn(
				`Tried to get loot ${this.item.id}, but the requirements were not met`,
				this.item,
			);
			return [];
		}
		return [
			new InventoryItemLoot(
				this.item,
				this.amount.getRandomBetween(),
				this._inventory,
			),
		];
	}
}
