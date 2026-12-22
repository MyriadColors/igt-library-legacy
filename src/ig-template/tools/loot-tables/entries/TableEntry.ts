import type { LootTables } from "../../../features/loot-tables/LootTables";
import { IgtLootEntry } from "./IgtLootEntry";
import type { LootTableId } from "../LootTableId";
import type { IgtLoot } from "../rewards/IgtLoot";
import { IntRange } from "../../probability/IntRange";
import { NoRequirement } from "../../requirements/NoRequirement";
import type { Requirement } from "../../requirements/Requirement";

export class TableEntry extends IgtLootEntry {
	_lootTables: LootTables;
	table: LootTableId;

	constructor(
		table: LootTableId,
		lootTables: LootTables,
		weight: number = 1,
		amount: IntRange = new IntRange(1, 1),
		requirement: Requirement = new NoRequirement(),
	) {
		super(weight, amount, requirement);
		this.table = table;
		this._lootTables = lootTables;
	}

	getLoot(): IgtLoot[] {
		return this._lootTables.getTable(this.table).getLoot();
	}
}
