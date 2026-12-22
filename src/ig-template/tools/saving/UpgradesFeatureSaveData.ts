import type { SaveData } from "./SaveData";
import type { UpgradeSaveData } from "../upgrades/UpgradeSaveData";

export interface UpgradesFeatureSaveData extends SaveData {
	upgrades: UpgradeSaveData[];
}
