import type { IgtAchievements } from "./features/achievements/IgtAchievements";
import type { IgtRedeemableCodes } from "./features/codes/IgtRedeemableCodes";
import type { IgtInventory } from "./features/inventory/IgtInventory";
import type { IgtItemList } from "./features/items/IgtItemList";
import type { IgtKeyItems } from "./features/key-items/IgtKeyItems";
import type { LootTables } from "./features/loot-tables/LootTables";
import type { IgtSettings } from "./features/settings/IgtSettings";
import type { IgtSpecialEvents } from "./features/special-events/IgtSpecialEvents";
import type { IgtStatistics } from "./features/statistics/IgtStatistics";
import type { IgtWallet } from "./features/wallet/IgtWallet";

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
