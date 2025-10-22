import { Currency } from "@/ig-template/features/wallet/Currency";
import type { CurrencyType } from "@/ig-template/features/wallet/CurrencyType";
import { IgtAbstractUpgrade } from "@/ig-template/tools/upgrades/IgtAbstractUpgrade";
import type { UpgradeId } from "@/ig-template/tools/upgrades/UpgradeId";
import type { UpgradeType } from "@/ig-template/tools/upgrades/UpgradeType";

export class DiscreteUpgrade extends IgtAbstractUpgrade {
	costList: Currency[] = [];
	bonusList: number[] = [];

	constructor(
		id: UpgradeId,
		type: UpgradeType,
		displayName: string,
		maxLevel: number,
		costList: Currency[],
		bonusList: number[],
	) {
		super(id, type, displayName, maxLevel);
		this.costList = costList;
		this.bonusList = bonusList;
		if (this.costList.length + 1 !== this.bonusList.length) {
			throw new Error(
				`BonusList must have a length 1 larger than CostList, got (${this.bonusList.length}) and (${this.costList.length}) respectively`,
			);
		}
	}

	getCost(): Currency {
		if (this.isMaxLevel()) {
			return new Currency(Infinity, "none" as CurrencyType);
		}
		return this.costList[this.level];
	}

	getBonusForLevel(level: number): number {
		return this.bonusList[level];
	}
}
