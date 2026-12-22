import { Currency } from "../../../features/wallet/Currency";
import type { CurrencyType } from "../../../features/wallet/CurrencyType";
import type { IgtWallet } from "../../../features/wallet/IgtWallet";
import { IgtLoot } from "./IgtLoot";

export class CurrencyLoot extends IgtLoot {
	loot: CurrencyType;
	_wallet: IgtWallet;

	constructor(amount: number, type: CurrencyType, wallet: IgtWallet) {
		super(amount);
		this.loot = type;
		this._wallet = wallet;
	}

	apply(): void {
		this._wallet.gainCurrency(this.currency);
	}

	get currency(): Currency {
		return new Currency(this.amount, this.loot);
	}

	equals(other: IgtLoot): boolean {
		return other instanceof CurrencyLoot && other.loot === this.loot;
	}

	clone(): CurrencyLoot {
		return new CurrencyLoot(this.amount, this.loot, this._wallet);
	}
}
