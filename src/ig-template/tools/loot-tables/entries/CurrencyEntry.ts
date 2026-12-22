import type { CurrencyType } from "../../../features/wallet/CurrencyType";
import type { IgtWallet } from "../../../features/wallet/IgtWallet";
import { IgtLootEntry } from "./IgtLootEntry";
import { CurrencyLoot } from "../rewards/CurrencyLoot";
import type { IntRange } from "../../probability/IntRange";
import { NoRequirement } from "../../requirements/NoRequirement";
import type { Requirement } from "../../requirements/Requirement";

export class CurrencyEntry extends IgtLootEntry {
	_wallet: IgtWallet;
	type: CurrencyType;

	constructor(
		amount: IntRange,
		type: CurrencyType,
		wallet: IgtWallet,
		weight: number = 1,
		requirement: Requirement = new NoRequirement(),
	) {
		super(weight, amount, requirement);
		this.type = type;
		this._wallet = wallet;
	}

	getLoot(): CurrencyLoot[] {
		if (!this.canGet()) {
			return [];
		}
		return [
			new CurrencyLoot(this.amount.getRandomBetween(), this.type, this._wallet),
		];
	}
}
