import type { CurrencySaveData } from "@/ig-template/features/wallet/CurrencySaveData";
import type { SaveData } from "@/ig-template/tools/saving/SaveData";

export interface WalletSaveData extends SaveData {
	currencies: CurrencySaveData[];
}
