import type { IgtKeyItems } from "@/ig-template/features/key-items/IgtKeyItems";
import type { KeyItem } from "@/ig-template/features/key-items/KeyItem";
import { IgtLootEntry } from "@/ig-template/tools/loot-tables/entries/IgtLootEntry";
import { KeyItemLoot } from "@/ig-template/tools/loot-tables/rewards/KeyItemLoot";
import { IntRange } from "@/ig-template/tools/probability/IntRange";
import { NoRequirement } from "@/ig-template/tools/requirements/NoRequirement";
import type { Requirement } from "@/ig-template/tools/requirements/Requirement";

export class KeyItemEntry extends IgtLootEntry {
	_keyItems: IgtKeyItems;
	item: KeyItem;

	constructor(
		item: KeyItem,
		KeyItems: IgtKeyItems,
		weight: number = 1,
		requirement: Requirement = new NoRequirement(),
	) {
		super(weight, new IntRange(1, 1), requirement);
		this.item = item;
		this._keyItems = KeyItems;
	}

	getLoot(): KeyItemLoot[] {
		if (!this.canGet() || this._keyItems.hasKeyItem(this.item.id)) {
			return [];
		}
		return [new KeyItemLoot(this.item, this._keyItems)];
	}
}
