import { describe, expect, test } from "vitest";

import { IgtKeyItems } from "@/ig-template/features/key-items/IgtKeyItems";
import { KeyItem } from "@/ig-template/features/key-items/KeyItem";
import type { KeyItemId } from "@/ig-template/features/key-items/KeyItemId";
import { KeyItemRequirement } from "@/ig-template/features/key-items/KeyItemRequirement";

describe("Key Item Requirement", () => {
	const id = "dummy" as KeyItemId;

	test("normal usage", () => {
		const keyItems = new IgtKeyItems();
		const keyItem = keyItems.registerKeyItem(new KeyItem(id, "test", ""));
		const requirement = new KeyItemRequirement(keyItems, id);

		expect(requirement.isCompleted).toBe(false);
		keyItem.unlock();

		expect(requirement.isCompleted).toBe(true);
	});
});
