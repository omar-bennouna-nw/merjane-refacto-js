import {type ProductDecision, type ProductPolicy} from '../product-policy.js';
import {type Product} from '../product.js';
import {addDays} from '@/shared/date.js';

export const seasonalProductPolicy: ProductPolicy = (product, now) => {
	const {available, seasonStartDate, seasonEndDate} = product;
	// A seasonal product always has a season. Without an end date, the season is over.
	if (seasonEndDate === null) {
		return outOfStock(0);
	}

	if (available > 0 && isInSeason(now, seasonStartDate, seasonEndDate)) {
		return {available: available - 1};
	}

	return decideRestocking(product, seasonEndDate, now);
};

/** Without a start date, the season has already started. */
function isInSeason(now: Date, startDate: Product['seasonStartDate'], endDate: Date): boolean {
	return (startDate === null || now > startDate) && now < endDate;
}

/** For a product which cannot be sold now: out of its season or out of stock. */
function decideRestocking({available, leadTime, seasonStartDate}: Product, seasonEndDate: Date, now: Date): ProductDecision {
	const isRestockedAfterSeason = addDays(now, leadTime) > seasonEndDate;
	if (isRestockedAfterSeason) {
		return outOfStock(0);
	}

	const isBeforeSeason = seasonStartDate !== null && now < seasonStartDate;
	if (isBeforeSeason) {
		return outOfStock(available);
	}

	return {available, notification: {type: 'DELAY', leadTime}};
}

function outOfStock(available: number): ProductDecision {
	return {available, notification: {type: 'OUT_OF_STOCK'}};
}
