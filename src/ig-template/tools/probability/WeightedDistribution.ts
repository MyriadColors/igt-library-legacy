import type { Outcome } from "./Outcome";
import { Random } from "./Random";

export class WeightedDistribution<T> {
	outcomes: Outcome<T>[];

	constructor(outcomes: Outcome<T>[] = []) {
		this.outcomes = outcomes;
	}

	public outcomesWithMetRequirements(): Outcome<T>[] {
		return this.outcomes.filter((o) => o.canGet());
	}

	draw(): T {
		const outcomes = this.outcomesWithMetRequirements();
		if (outcomes.length === 0) {
			throw new Error("Cannot draw from empty distribution");
		}
		const totalWeight = WeightedDistribution.calculateTotalWeight(outcomes);
		if (totalWeight <= 0) {
			return Random.fromArray(outcomes).item;
		}
		const random = Random.floatBetween(0, totalWeight);

		let weight: number = 0;
		for (const outcome of outcomes) {
			weight += outcome.weight;
			if (random <= weight) {
				return outcome.item;
			}
		}
		console.error(
			`Could not draw an item for random ${random}. This should never happen`,
		);
		return Random.fromArray(outcomes).item;
	}

	/**
	 * Calculate the total weight of all outcomes
	 */
	getTotalWeight(): number {
		return WeightedDistribution.calculateTotalWeight(
			this.outcomesWithMetRequirements(),
		);
	}

	protected static calculateTotalWeight<T>(outcomes: Outcome<T>[]): number {
		let weight = 0;
		for (const outcome of outcomes) {
			if (outcome.weight < 0) {
				throw new Error(`Outcome weight cannot be negative, got ${outcome.weight}`);
			}
			weight += outcome.weight;
		}
		return weight;
	}

	addOutcome(outcome: Outcome<T>): void {
		this.outcomes.push(outcome);
	}

	removeOutcome(outcome: Outcome<T>): void {
		const index = this.outcomes.indexOf(outcome);
		if (index !== -1) {
			this.outcomes.splice(index, 1);
		}
	}
}
