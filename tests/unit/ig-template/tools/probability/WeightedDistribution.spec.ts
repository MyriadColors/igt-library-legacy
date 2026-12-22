import { describe, expect, test } from "vitest";
import { ImpossibleRequirement } from "@/ig-template/tools/requirements/ImpossibleRequirement";
import { NoRequirement } from "@/ig-template/tools/requirements/NoRequirement";
import { Outcome } from "@/ig-template/tools/probability/Outcome";
import { WeightedDistribution } from "@/ig-template/tools/probability/WeightedDistribution";

describe("WeightedDistribution", () => {
	test("throws when no outcomes are available", () => {
		const distribution = new WeightedDistribution<string>();
		expect(() => distribution.draw()).toThrow();
	});

	test("does not draw unavailable outcomes", () => {
		const distribution = new WeightedDistribution<string>([
			new Outcome("blocked", 100, new ImpossibleRequirement()),
			new Outcome("allowed", 1, new NoRequirement()),
		]);

		expect(distribution.getTotalWeight()).toBe(1);
		for (let i = 0; i < 20; i++) {
			expect(distribution.draw()).toBe("allowed");
		}
	});

	test("negative weights throw", () => {
		const distribution = new WeightedDistribution<string>([
			new Outcome("bad", -1),
		]);
		expect(() => distribution.getTotalWeight()).toThrow();
		expect(() => distribution.draw()).toThrow();
	});

	test("draws only available outcomes across many rolls", () => {
		const distribution = new WeightedDistribution<string>([
			new Outcome("a", 1),
			new Outcome("b", 1),
			new Outcome("blocked", 1, new ImpossibleRequirement()),
		]);
		const seen = new Set<string>();
		for (let i = 0; i < 100; i++) {
			seen.add(distribution.draw());
		}
		expect(seen.has("a")).toBe(true);
		expect(seen.has("b")).toBe(true);
		expect(seen.has("blocked")).toBe(false);
	});
});
