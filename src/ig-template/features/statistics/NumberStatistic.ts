import { AbstractStatistic } from "./AbstractStatistic";
import type { StatisticId } from "./StatisticId";

export class NumberStatistic extends AbstractStatistic {
	value: number;

	constructor(id: StatisticId, description: string, value: number = 0) {
		super(id, description);
		this.value = value;
	}
}
