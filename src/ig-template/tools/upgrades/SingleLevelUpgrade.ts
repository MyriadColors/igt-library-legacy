import type { Currency } from "@/ig-template/features/wallet/Currency";
import { DiscreteUpgrade } from "@/ig-template/tools/upgrades/DiscreteUpgrade";
import type { UpgradeId } from "@/ig-template/tools/upgrades/UpgradeId";
import type { UpgradeType } from "@/ig-template/tools/upgrades/UpgradeType";

/**
 * An upgrade with a max level of 1
 */
export class SingleLevelUpgrade extends DiscreteUpgrade {
	constructor(
		id: UpgradeId,
		type: UpgradeType,
		displayName: string,
		cost: Currency,
		bonus: number,
	) {
		super(id, type, displayName, 1, [cost], [0, bonus]);
	}

	isBought(): boolean {
		return this.isMaxLevel();
	}
}
