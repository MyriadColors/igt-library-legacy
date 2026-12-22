import type { Currency } from "../../features/wallet/Currency";
import { DiscreteUpgrade } from "./DiscreteUpgrade";
import type { UpgradeId } from "./UpgradeId";
import type { UpgradeType } from "./UpgradeType";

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
