import type { RedeemableCodeId } from "./RedeemableCodeId";
import type { SaveData } from "../../tools/saving/SaveData";

/**
 * Redeemed codes are saved as a list of keys
 */
export class RedeemableCodesSaveData implements SaveData {
	list: RedeemableCodeId[];

	constructor(list: RedeemableCodeId[]) {
		this.list = list;
	}
}
