import { IgtFeature } from "@/ig-template/features/IgtFeature";
import type { AbstractItem } from "@/ig-template/features/items/AbstractItem";
import { EmptyItem } from "@/ig-template/features/items/EmptyItem";
import type { ItemId } from "@/ig-template/features/items/ItemId";
import type { IgtFeatures } from "@/ig-template/IgtFeatures";
import type { SaveData } from "@/ig-template/tools/saving/SaveData";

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
