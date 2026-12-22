import type { Currency } from "../../features/wallet/Currency";
import { IgtAbstractUpgrade } from "./IgtAbstractUpgrade";
import type { UpgradeId } from "./UpgradeId";
import type { UpgradeType } from "./UpgradeType";

export class ContinuousUpgrade extends IgtAbstractUpgrade {
	bonusFunc: (level: number) => number;
	costFunc: (level: number) => Currency;

	constructor(
		id: UpgradeId,
		type: UpgradeType,
		displayName: string,
		maxLevel: number,
		bonusFunc: (level: number) => number,
		costFunc: (level: number) => Currency,
	) {
		super(id, type, displayName, maxLevel);
		this.bonusFunc = bonusFunc;
		this.costFunc = costFunc;
	}

	getBonusForLevel(level: number): number {
		return this.bonusFunc(level);
	}

	getCost(): Currency {
		return this.costFunc(this.level);
	}
}
