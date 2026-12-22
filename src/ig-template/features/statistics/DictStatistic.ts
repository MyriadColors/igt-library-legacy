import { AbstractStatistic } from "./AbstractStatistic";
import type { StatisticId } from "./StatisticId";

export class DictStatistic extends AbstractStatistic {
	value: { [key: string]: number };

	constructor(
		id: StatisticId,
		description: string,
		value: { [key: string]: number },
	) {
		super(id, description);
		this.value = value;
	}
}
