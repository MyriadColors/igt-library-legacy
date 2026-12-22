import type { IgtInventory } from "../../../features/inventory/IgtInventory";
import type { AbstractItem } from "../../../features/items/AbstractItem";
import { IgtLootEntry } from "./IgtLootEntry";
import { InventoryItemLoot } from "../rewards/InventoryItemLoot";
import { IntRange } from "../../probability/IntRange";
import { NoRequirement } from "../../requirements/NoRequirement";
import type { Requirement } from "../../requirements/Requirement";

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
