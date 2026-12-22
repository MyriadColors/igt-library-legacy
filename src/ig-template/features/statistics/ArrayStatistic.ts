import { AbstractStatistic } from "./AbstractStatistic";
import type { StatisticId } from "./StatisticId";

export class ArrayStatistic extends AbstractStatistic {
	value: number[];

	constructor(id: StatisticId, description: string, value: number[]) {
		super(id, description);
		this.value = value;
	}
}
