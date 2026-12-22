import type { CurrencyType } from "./CurrencyType";
import type { IgtWallet } from "./IgtWallet";
import { Requirement } from "../../tools/requirements/Requirement";

export class CurrencyRequirement extends Requirement {
	private _wallet: IgtWallet;
	amount: number;
	type: CurrencyType;

	constructor(wallet: IgtWallet, amount: number, type: CurrencyType) {
		super();
		this._wallet = wallet;
		this.amount = amount;
		this.type = type;
	}

	get actualValue(): number {
		return this._wallet.getAmount(this.type);
	}

	get targetValue(): number {
		return this.amount;
	}

	get hint(): string {
		return `Have ${this.amount} ${this.type}`;
	}
}
