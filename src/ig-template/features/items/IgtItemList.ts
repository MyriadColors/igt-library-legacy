import { IgtFeature } from "../IgtFeature";
import type { AbstractItem } from "./AbstractItem";
import { EmptyItem } from "./EmptyItem";
import type { ItemId } from "./ItemId";
import type { IgtFeatures } from "../../IgtFeatures";
import type { SaveData } from "../../tools/saving/SaveData";

export abstract class IgtItemList extends IgtFeature {
	protected constructor(saveKey: string = "item-list") {
		super(saveKey);
	}

	initialize(features: IgtFeatures): void {
		super.initialize(features);
	}

	get empty(): EmptyItem {
		return new EmptyItem();
	}

	load(): void {
		// Empty
	}

	save(): SaveData {
		return {};
	}

	abstract getItem(id: ItemId): AbstractItem;
}
