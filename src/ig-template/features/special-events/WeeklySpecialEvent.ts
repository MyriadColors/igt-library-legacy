import { SpecialEvent } from "./SpecialEvent";
import type { SpecialEventId } from "./SpecialEventId";
import { NoRequirement } from "../../tools/requirements/NoRequirement";
import type { Requirement } from "../../tools/requirements/Requirement";
import { DateHelper } from "../../util/DateHelper";

/**
 * A special event that happens weekly.
 */
export class WeeklySpecialEvent extends SpecialEvent {
	constructor(
		id: SpecialEventId,
		title: string,
		description: string,
		startTime: Date,
		endTime: Date,
		startFunction: () => void,
		endFunction: () => void,
		requirement: Requirement = new NoRequirement(),
	) {
		super(
			id,
			title,
			description,
			startTime,
			endTime,
			startFunction,
			endFunction,
			requirement,
		);
	}

	end(): void {
		const now = Date.now();
		while (+this.endTime < now) {
			this.increaseWeek();
		}
		super.end();
	}

	increaseWeek(): void {
		this.startTime = DateHelper.addWeeks(this.startTime, 1);
		this.endTime = DateHelper.addWeeks(this.endTime, 1);
	}
}
