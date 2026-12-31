import {type Product} from './product.js';

export type ProductNotification =
	| {type: 'DELAY'; leadTime: number}
	| {type: 'OUT_OF_STOCK'}
	| {type: 'EXPIRATION'; expiryDate: Product['expiryDate']};

/** What must happen to a product once it has been ordered. */
export type ProductDecision = {
	available: number;
	notification?: ProductNotification;
};

/**
 * Business rules of one type of product.
 * A policy only decides: it neither saves the stock nor sends the notification.
 */
export type ProductPolicy = (product: Product, now: Date) => ProductDecision;
