import { IgtFeature } from "../IgtFeature";
import type { LootTable } from "../../tools/loot-tables/LootTable";
import type { LootTableId } from "../../tools/loot-tables/LootTableId";
import type { SaveData } from "../../tools/saving/SaveData";

export abstract class LootTables extends IgtFeature {
	protected constructor(saveKey: string = "loot-tables") {
		super(saveKey);
	}

	abstract getTable(id: LootTableId): LootTable;

	load(): void {
		// Empty
	}

	save(): SaveData {
		return {};
	}
}
