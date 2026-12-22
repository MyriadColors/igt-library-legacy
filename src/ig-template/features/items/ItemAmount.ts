import type { ItemId } from "./ItemId";

export class ItemAmount {
	id: ItemId;
	amount: number;

	constructor(id: ItemId, amount: number) {
		this.id = id;
		this.amount = amount;
	}
}
