import type { RedeemableCodeId } from "@/ig-template/features/codes/RedeemableCodeId";
import type { SaveData } from "@/ig-template/tools/saving/SaveData";

/**
 * Redeemed codes are saved as a list of keys
 */
export class RedeemableCodesSaveData implements SaveData {
	list: RedeemableCodeId[];

	constructor(list: RedeemableCodeId[]) {
		this.list = list;
	}
}
