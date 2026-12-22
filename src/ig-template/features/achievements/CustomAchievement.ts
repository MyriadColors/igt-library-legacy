import { Achievement } from "./Achievement";
import type { AchievementId } from "./AchievementId";
import { ManualRequirement } from "../../tools/requirements/ManualRequirement";

export class CustomAchievement extends Achievement {
	constructor(
		key: AchievementId,
		title: string,
		description: string,
		image: string = "",
		isHidden: boolean = false,
	) {
		super(key, title, description, new ManualRequirement(), image, isHidden);
	}

	forceComplete(): void {
		(this.requirement as ManualRequirement).forceCompletion();
	}
}
