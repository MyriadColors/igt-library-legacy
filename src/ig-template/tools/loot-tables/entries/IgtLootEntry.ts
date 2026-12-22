import type { IgtLoot } from "../rewards/IgtLoot";
import { IntRange } from "../../probability/IntRange";
import { NoRequirement } from "../../requirements/NoRequirement";
import type { Requirement } from "../../requirements/Requirement";

export abstract class IgtLootEntry {
	public weight: number;
	public amount: IntRange;
	public requirement: Requirement;

	protected constructor(
		weight: number = 1,
		amount: IntRange = new IntRange(1, 1),
		requirement: Requirement = new NoRequirement(),
	) {
		this.weight = weight;
		this.amount = amount;
		this.requirement = requirement;
	}

	public canGet(): boolean {
		return this.requirement.isCompleted;
	}

	public abstract getLoot(): IgtLoot[];
}
