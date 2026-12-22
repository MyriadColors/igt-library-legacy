import type { AchievementId } from "./AchievementId";
import type { SaveData } from "../../tools/saving/SaveData";

/**
 * Unlocked achievements are saved as a list of keys
 */
export class AchievementsSaveData implements SaveData {
	list: AchievementId[];

	constructor() {
		this.list = [];
	}

	addAchievement(key: AchievementId): void {
		this.list.push(key);
	}
}
