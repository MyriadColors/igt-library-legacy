import { IgtFeature } from "@/ig-template/features/IgtFeature";
import type { LootTable } from "@/ig-template/tools/loot-tables/LootTable";
import type { LootTableId } from "@/ig-template/tools/loot-tables/LootTableId";
import type { SaveData } from "@/ig-template/tools/saving/SaveData";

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
