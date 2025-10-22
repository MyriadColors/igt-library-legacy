import type { IgtAchievements } from "@/ig-template/features/achievements/IgtAchievements";
import type { IgtRedeemableCodes } from "@/ig-template/features/codes/IgtRedeemableCodes";
import type { IgtInventory } from "@/ig-template/features/inventory/IgtInventory";
import type { IgtItemList } from "@/ig-template/features/items/IgtItemList";
import type { IgtKeyItems } from "@/ig-template/features/key-items/IgtKeyItems";
import type { LootTables } from "@/ig-template/features/loot-tables/LootTables";
import type { IgtSettings } from "@/ig-template/features/settings/IgtSettings";
import type { IgtSpecialEvents } from "@/ig-template/features/special-events/IgtSpecialEvents";
import type { IgtStatistics } from "@/ig-template/features/statistics/IgtStatistics";
import type { IgtWallet } from "@/ig-template/features/wallet/IgtWallet";

export interface IgtFeatures {
	wallet?: IgtWallet;
	settings?: IgtSettings;
	codes?: IgtRedeemableCodes;
	inventory?: IgtInventory;
	itemList?: IgtItemList;
	keyItems?: IgtKeyItems;
	lootTables?: LootTables;
	specialEvents?: IgtSpecialEvents;
	statistics?: IgtStatistics;
	achievements?: IgtAchievements;
}
