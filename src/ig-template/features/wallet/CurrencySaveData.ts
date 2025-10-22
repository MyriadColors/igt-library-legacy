import type { CurrencyType } from "@/ig-template/features/wallet/CurrencyType";
import type { SaveData } from "@/ig-template/tools/saving/SaveData";

export interface CurrencySaveData extends SaveData {
	type: CurrencyType;
	amount: number;
}
