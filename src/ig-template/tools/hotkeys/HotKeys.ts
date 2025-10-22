import Mousetrap from "mousetrap";
import type { KeyBind } from "@/ig-template/tools/hotkeys/KeyBind";
import type { KeyBindDescription } from "@/ig-template/tools/hotkeys/KeyBindDescription";
import { KeyEventType } from "@/ig-template/tools/hotkeys/KeyEventType";

/**
 * Easily add KeyBinds from anywhere in your codebase.
 * Very useful to easily switch tabs or claim resources!
 */
export class HotKeys {
	/**
	 * List of all registered keybinds
	 */
	protected static _keyBinds: KeyBind[] = [];

	/**
	 * Register a keybind with mousetrap, but add the requirement in the callback.
	 */
	public static addKeyBind(keyBind: KeyBind): void {
		Mousetrap.bind(
			keyBind.keys,
			() => {
				if (keyBind.requirement.isCompleted) {
					keyBind.callback();
				}
			},
			keyBind.eventType,
		);
		HotKeys._keyBinds.push(keyBind);
	}

	/**
	 * Unregister a keybind from mousetrap.
	 */
	public static removeKeyBind(
		keys: string | string[],
		action = KeyEventType.KeyDown,
	): void {
		HotKeys._keyBinds = HotKeys._keyBinds.filter(
			(keyBind) => keyBind.keys !== keys,
		);
		Mousetrap.unbind(keys, action);
	}

	/**
	 * Manyally trigger a callback. Note that the requirement still needs to be completed for it to run.
	 */
	public static trigger(keys: string, action = KeyEventType.KeyDown): void {
		Mousetrap.trigger(keys, action);
	}

	/**
	 * Generate a list of all descriptions to show in the UI.
	 */
	public static getKeyBindDescriptions(): KeyBindDescription[] {
		return HotKeys._keyBinds.map((keyBind) => {
			const keysText: string =
				typeof keyBind.keys === "string"
					? keyBind.keys
					: keyBind.keys.join(", ");

			return {
				keys: keysText,
				description: keyBind.description,
			};
		});
	}

	/**
	 * Remove all registered keybinds.
	 */
	public static reset(): void {
		HotKeys._keyBinds = [];
		Mousetrap.reset();
	}
}
