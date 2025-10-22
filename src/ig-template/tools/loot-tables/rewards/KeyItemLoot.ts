import type { IgtKeyItems } from "@/ig-template/features/key-items/IgtKeyItems";
import type { KeyItem } from "@/ig-template/features/key-items/KeyItem";
import { IgtLoot } from "@/ig-template/tools/loot-tables/rewards/IgtLoot";

export class KeyItemLoot extends IgtLoot {
	loot: KeyItem;
	_keyItems: IgtKeyItems;

	constructor(loot: KeyItem, keyItems: IgtKeyItems) {
		super(1);
		this.loot = loot;
		this._keyItems = keyItems;
	}

	apply(): void {
		this._keyItems.gainKeyItem(this.loot.id);
	}

	equals(other: IgtLoot): boolean {
		return other instanceof KeyItemLoot && other.loot.id === this.loot.id;
	}
}
