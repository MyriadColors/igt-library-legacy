import { describe, expect, test } from "vitest";
import type { CurrencyType } from "@/ig-template/features/wallet/CurrencyType";
import { IgtWallet } from "@/ig-template/features/wallet/IgtWallet";
import { CurrencyEntry } from "@/ig-template/tools/loot-tables/entries/CurrencyEntry";
import { LootTable } from "@/ig-template/tools/loot-tables/LootTable";
import type { LootTableId } from "@/ig-template/tools/loot-tables/LootTableId";
import { CurrencyLoot } from "@/ig-template/tools/loot-tables/rewards/CurrencyLoot";
import { IntRange } from "@/ig-template/tools/probability/IntRange";

describe("LootTable", () => {
	const money: CurrencyType = "money";
	const wallet = new IgtWallet([money]);
	const tableId = "table" as LootTableId;

	test("getOneFrom returns nothing when there is no weight", () => {
		const entry = new CurrencyEntry(new IntRange(1, 1), money, wallet, 0);
		const table = new LootTable(tableId, [], [entry], []);

		expect(table.getOneFrom([])).toEqual([]);
		expect(table.getOneFrom([entry])).toEqual([]);
	});

	test("getOneFrom returns loot for positive weight", () => {
		const entry = new CurrencyEntry(new IntRange(1, 1), money, wallet, 1);
		const table = new LootTable(tableId, [], [entry], []);

		const loot = table.getOneFrom([entry]);
		expect(loot.length).toBe(1);
		expect(loot[0]).toBeInstanceOf(CurrencyLoot);
	});

	test("negative weight throws", () => {
		const entry = new CurrencyEntry(new IntRange(1, 1), money, wallet, -1);
		expect(() => LootTable.calculateWeightSum([entry])).toThrow();
	});

	test("simplifyLoot merges duplicates without mutating input", () => {
		const table = new LootTable(tableId, [], [], []);
		const first = new CurrencyLoot(2, money, wallet);
		const second = new CurrencyLoot(3, money, wallet);

		const result = table.simplifyLoot([first, second]);

		expect(result.length).toBe(1);
		expect(result[0].amount).toBe(5);
		expect(first.amount).toBe(2);
		expect(second.amount).toBe(3);
	});

	test("roll gains currency", () => {
		const entry = new CurrencyEntry(new IntRange(4, 4), money, wallet, 1);
		const table = new LootTable(tableId, [], [entry], []);

		table.roll();

		expect(wallet.getAmount(money)).toBe(4);
	});
});
