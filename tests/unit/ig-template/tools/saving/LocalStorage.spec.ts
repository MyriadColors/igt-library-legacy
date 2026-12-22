import { beforeEach, describe, expect, test } from "vitest";
import { DefaultSaveEncoder } from "@/ig-template/tools/saving/DefaultSaveEncoder";
import { IgtSaveEncoder } from "@/ig-template/tools/saving/IgtSaveEncoder";
import { LocalStorage } from "@/ig-template/tools/saving/LocalStorage";

class StrictEncoder extends IgtSaveEncoder {
	encode(data: string): string {
		return `enc:${data}`;
	}

	decode(data: string): string {
		if (typeof data !== "string") {
			throw new Error("Expected string input");
		}
		if (!data.startsWith("enc:")) {
			throw new Error("Missing prefix");
		}
		return data.slice(4);
	}
}

describe("LocalStorage", () => {
	const key = "test-save-key";

	beforeEach(() => {
		localStorage.clear();
	});

	test("missing key returns null without calling decoder", () => {
		const encoder = new StrictEncoder();
		expect(LocalStorage.get(key, encoder)).toBeNull();
	});

	test("round-trips data with strict encoder", () => {
		const encoder = new StrictEncoder();
		localStorage.setItem(key, encoder.encode(JSON.stringify({ a: 1 })));

		expect(LocalStorage.get(key, encoder)).toEqual({ a: 1 });
	});

	test("corrupt json returns null", () => {
		localStorage.setItem(key, "{not json");
		expect(LocalStorage.get(key, new DefaultSaveEncoder())).toBeNull();
	});

	test("decode failure returns null", () => {
		localStorage.setItem(key, "plain-json");
		expect(LocalStorage.get(key, new StrictEncoder())).toBeNull();
	});

	test("store and delete", () => {
		const encoder = new DefaultSaveEncoder();
		LocalStorage.store(key, { a: 1 }, encoder);
		expect(LocalStorage.get(key, encoder)).toEqual({ a: 1 });

		LocalStorage.delete(key);
		expect(LocalStorage.get(key, encoder)).toBeNull();
	});
});
