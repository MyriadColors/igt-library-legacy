import { Achievement } from "./Achievement";
import type { AchievementId } from "./AchievementId";
import { ManualRequirement } from "../../tools/requirements/ManualRequirement";

export class CustomAchievement extends Achievement {
	protected _manualRequirement: ManualRequirement;

	constructor(
		key: AchievementId,
		title: string,
		description: string,
		image: string = "",
		isHidden: boolean = false,
	) {
		const requirement = new ManualRequirement();
		super(key, title, description, requirement, image, isHidden);
		this._manualRequirement = requirement;
	}

	forceComplete(): void {
		this._manualRequirement.forceCompletion();
	}
}
