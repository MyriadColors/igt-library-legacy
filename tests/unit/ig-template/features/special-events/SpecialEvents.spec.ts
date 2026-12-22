import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { IgtSpecialEvents } from "@/ig-template/features/special-events/IgtSpecialEvents";
import type { SpecialEventId } from "@/ig-template/features/special-events/SpecialEventId";
import { WeeklySpecialEvent } from "@/ig-template/features/special-events/WeeklySpecialEvent";

describe("SpecialEvents", () => {
	const id = "weekly" as SpecialEventId;

	beforeEach(() => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-01-22T00:00:00Z"));
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	test("weekly event missed for weeks ends once and catches up", () => {
		let endCount = 0;
		const event = new WeeklySpecialEvent(
			id,
			"title",
			"description",
			new Date("2025-12-25T00:00:00Z"),
			new Date("2025-12-26T00:00:00Z"),
			() => {},
			() => {
				endCount++;
			},
		);
		event.isActive = true;

		event.end();

		expect(endCount).toBe(1);
		expect(event.isActive).toBe(false);
		expect(+event.endTime).toBeGreaterThanOrEqual(Date.now());

		const events = new IgtSpecialEvents();
		events.addEvent(event);
		events.update(1);
		expect(endCount).toBe(1);
	});

	test("event starts and ends once through feature update", () => {
		let startCount = 0;
		let endCount = 0;
		const start = new Date(Date.now() - 1000);
		const end = new Date(Date.now() + 1000);
		const event = new WeeklySpecialEvent(
			id,
			"title",
			"description",
			start,
			end,
			() => {
				startCount++;
			},
			() => {
				endCount++;
			},
		);

		const events = new IgtSpecialEvents();
		events.addEvent(event);
		events.update(1);
		expect(startCount).toBe(1);
		expect(event.isActive).toBe(true);

		vi.advanceTimersByTime(3 * 60 * 60 * 1000);
		events.update(1);
		expect(endCount).toBe(1);
		expect(event.isActive).toBe(false);

		events.update(1);
		expect(endCount).toBe(1);
	});
});
