import Mousetrap from "mousetrap";
import type { KeyBind } from "./KeyBind";
import type { KeyBindDescription } from "./KeyBindDescription";
import { KeyEventType } from "./KeyEventType";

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
			(keyBind) =>
				keyBind.eventType !== action || !HotKeys.keysEqual(keyBind.keys, keys),
		);
		Mousetrap.unbind(keys, action);
	}

	protected static keysEqual(
		a: string | string[],
		b: string | string[],
	): boolean {
		if (typeof a === "string" && typeof b === "string") {
			return a === b;
		}
		if (Array.isArray(a) && Array.isArray(b)) {
			return a.length === b.length && a.every((key, i) => key === b[i]);
		}
		return false;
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
