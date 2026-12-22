import type { IgtSaveEncoder } from "./IgtSaveEncoder";

export class LocalStorage {
	public static store(
		key: string,
		data: Record<string, unknown>,
		saveEncoder: IgtSaveEncoder,
	): void {
		const saveString = saveEncoder.encode(JSON.stringify(data));
		localStorage.setItem(key, saveString);
	}

	public static get(
		key: string,
		saveEncoder: IgtSaveEncoder,
	): Record<string, unknown> | null {
		const stored = localStorage.getItem(key);
		if (stored === null) {
			return null;
		}
		try {
			const saveString = saveEncoder.decode(stored);
			return JSON.parse(saveString) as Record<string, unknown>;
		} catch (e) {
			console.warn(`Could not load save for key ${key}`, e);
			return null;
		}
	}

	public static delete(key: string): void {
		localStorage.removeItem(key);
	}
}
