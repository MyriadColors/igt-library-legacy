import type { IgtKeyItems } from "../../../features/key-items/IgtKeyItems";
import type { KeyItem } from "../../../features/key-items/KeyItem";
import { IgtLootEntry } from "./IgtLootEntry";
import { KeyItemLoot } from "../rewards/KeyItemLoot";
import { IntRange } from "../../probability/IntRange";
import { NoRequirement } from "../../requirements/NoRequirement";
import type { Requirement } from "../../requirements/Requirement";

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
