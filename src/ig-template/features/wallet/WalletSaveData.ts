import type { CurrencySaveData } from "./CurrencySaveData";
import type { SaveData } from "../../tools/saving/SaveData";

export interface WalletSaveData extends SaveData {
	currencies: CurrencySaveData[];
}
