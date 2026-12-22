import type { IgtKeyItems } from "../../../features/key-items/IgtKeyItems";
import type { KeyItem } from "../../../features/key-items/KeyItem";
import { IgtLoot } from "./IgtLoot";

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

	clone(): KeyItemLoot {
		return new KeyItemLoot(this.loot, this._keyItems);
	}
}
