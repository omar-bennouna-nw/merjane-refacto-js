import {type ProductPolicy} from '../product-policy.js';

export const expirableProductPolicy: ProductPolicy = ({available, expiryDate}, now) => {
	// An expirable product always has an expiry date. Without one, it is considered as expired.
	const isExpired = expiryDate === null || expiryDate <= now;
	if (!isExpired && available > 0) {
		return {available: available - 1};
	}

	// The expiration is also announced when the product is out of stock but not expired yet.
	return {available: 0, notification: {type: 'EXPIRATION', expiryDate}};
};
