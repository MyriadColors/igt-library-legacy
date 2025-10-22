import { SpecialEvent } from "@/ig-template/features/special-events/SpecialEvent";
import type { SpecialEventId } from "@/ig-template/features/special-events/SpecialEventId";
import { NoRequirement } from "@/ig-template/tools/requirements/NoRequirement";
import type { Requirement } from "@/ig-template/tools/requirements/Requirement";
import { DateHelper } from "@/ig-template/util/DateHelper";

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
		this.increaseWeek();
		super.end();
	}

	increaseWeek(): void {
		this.startTime = DateHelper.addWeeks(this.startTime, 1);
		this.endTime = DateHelper.addWeeks(this.endTime, 1);
	}
}
