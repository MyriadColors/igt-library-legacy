import { beforeEach, describe, expect, test } from "vitest";

import { HotKeys } from "@/ig-template/tools/hotkeys/HotKeys";
import { KeyBind } from "@/ig-template/tools/hotkeys/KeyBind";
import type { KeyBindDescription } from "@/ig-template/tools/hotkeys/KeyBindDescription";
import { KeyEventType } from "@/ig-template/tools/hotkeys/KeyEventType";
import { NoRequirement } from "@/ig-template/tools/requirements/NoRequirement";

describe("HotKeys", () => {
	beforeEach(() => {
		HotKeys.reset();
	});

	const keys = "ctrl+s";

	test("add and remove keybind", () => {
		// Arrange

		// 2 callbacks and 3 description checks
		expect.assertions(2 + 3);

		const keyBind = new KeyBind(
			keys,
			"For test purposes",
			() => {
				// Assert
				expect(true).toBeTruthy();
			},
			new NoRequirement(),
		);

		// Act
		HotKeys.addKeyBind(keyBind);
		expect(HotKeys.getKeyBindDescriptions().length).toBe(1);

		// First trigger
		HotKeys.trigger(keys);

		HotKeys.removeKeyBind(keys);
		expect(HotKeys.getKeyBindDescriptions().length).toBe(0);

		// Doesn't work as it's removed
		HotKeys.trigger(keys);

		HotKeys.addKeyBind(keyBind);
		expect(HotKeys.getKeyBindDescriptions().length).toBe(1);

		// Second trigger
		HotKeys.trigger(keys);
	});

	test("keybind descriptions", () => {
		// Arrange
		const firstKeys = "ctrl+e";
		const firstDescription = "First keybind";

		const secondKeys = ["ctrl+a", "command+a"];
		const secondDescription = "Second keybind";

		const keyBind1 = new KeyBind(
			firstKeys,
			firstDescription,
			() => {
				// Empty
			},
			new NoRequirement(),
		);

		const keyBind2 = new KeyBind(
			secondKeys,
			secondDescription,
			() => {
				// Empty
			},
			new NoRequirement(),
		);

		const expectedDescriptions: KeyBindDescription[] = [
			{
				keys: firstKeys,
				description: firstDescription,
			},
			{
				keys: secondKeys.join(", "),
				description: secondDescription,
			},
		];

		// Act
		HotKeys.addKeyBind(keyBind1);
		HotKeys.addKeyBind(keyBind2);
		const actualDescriptions = HotKeys.getKeyBindDescriptions();

		// Assert
		expect(actualDescriptions).toEqual(expectedDescriptions);
	});

	test("removing one event type keeps the other", () => {
		const keyDownBind = new KeyBind(
			keys,
			"keydown",
			() => {},
			new NoRequirement(),
			KeyEventType.KeyDown,
		);
		const keyUpBind = new KeyBind(
			keys,
			"keyup",
			() => {},
			new NoRequirement(),
			KeyEventType.KeyUp,
		);
		HotKeys.addKeyBind(keyDownBind);
		HotKeys.addKeyBind(keyUpBind);

		HotKeys.removeKeyBind(keys, KeyEventType.KeyDown);

		const descriptions = HotKeys.getKeyBindDescriptions();
		expect(descriptions.length).toBe(1);
		expect(descriptions[0].description).toBe("keyup");
	});
});
