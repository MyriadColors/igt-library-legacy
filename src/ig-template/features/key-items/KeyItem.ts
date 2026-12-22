import type { KeyItemId } from "./KeyItemId";
import { NoRequirement } from "../../tools/requirements/NoRequirement";
import type { Requirement } from "../../tools/requirements/Requirement";

export class KeyItem {
	id: KeyItemId;
	name: string;
	description: string;
	unlockHint: string;
	image: string;
	isUnlocked: boolean = false;
	requirement: Requirement;

	constructor(
		id: KeyItemId,
		name: string,
		description: string,
		unlockHint: string = "",
		image: string = "",
		requirement: Requirement = new NoRequirement(),
	) {
		this.id = id;
		this.name = name;
		this.description = description;
		this.unlockHint = unlockHint;
		this.image = image;
		this.requirement = requirement;
	}

	unlock(): boolean {
		if (this.requirement.isCompleted && !this.isUnlocked) {
			this.isUnlocked = true;
			return true;
		}
		return false;
	}
}
