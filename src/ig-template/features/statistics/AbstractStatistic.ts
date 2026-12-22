import type { StatisticId } from "./StatisticId";
import type { StatisticsValue } from "./StatisticsValueType";

export abstract class AbstractStatistic {
	id: StatisticId;
	description: string;
	abstract value: StatisticsValue;

	protected constructor(id: StatisticId, description: string) {
		this.id = id;
		this.description = description;
	}
}
