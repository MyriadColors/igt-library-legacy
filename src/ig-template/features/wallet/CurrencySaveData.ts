import type { CurrencyType } from "./CurrencyType";
import type { SaveData } from "../../tools/saving/SaveData";

export interface CurrencySaveData extends SaveData {
	type: CurrencyType;
	amount: number;
}
