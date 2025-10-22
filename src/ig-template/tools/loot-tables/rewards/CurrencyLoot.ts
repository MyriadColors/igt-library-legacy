import { Currency } from "@/ig-template/features/wallet/Currency";
import type { CurrencyType } from "@/ig-template/features/wallet/CurrencyType";
import type { IgtWallet } from "@/ig-template/features/wallet/IgtWallet";
import { IgtLoot } from "@/ig-template/tools/loot-tables/rewards/IgtLoot";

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
}
