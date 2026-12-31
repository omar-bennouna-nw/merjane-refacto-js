import {
	describe, it, expect, beforeEach,
	afterEach,
} from 'vitest';
import {OrderRepository} from './order.repository.js';
import {orders, ordersToProducts, products} from '@/db/schema.js';
import {type Database} from '@/db/type.js';
import {createDatabaseMock, cleanUp} from '@/utils/test-utils/database-tools.js';
import {buildProduct, daysFromNow} from '@/utils/test-utils/product.fixture.js';

describe('OrderRepository', () => {
	let database: Database;
	let databaseName: string;
	let closeDatabase: () => void;
	let orderRepository: OrderRepository;

	beforeEach(async () => {
		({databaseMock: database, databaseName, close: closeDatabase} = await createDatabaseMock());
		orderRepository = new OrderRepository({db: database});
	});

	afterEach(async () => {
		closeDatabase();
		await cleanUp(databaseName);
	});

	it('finds an order with its own products only', async () => {
		const cable = buildProduct({id: 1, name: 'USB Cable'});
		const milk = buildProduct({
			id: 2, name: 'Milk', type: 'EXPIRABLE', expiryDate: daysFromNow(5),
		});
		const productOfAnotherOrder = buildProduct({id: 3, name: 'USB Dongle'});
		await database.insert(products).values([cable, milk, productOfAnotherOrder]);
		await database.insert(orders).values([{id: 1}, {id: 2}]);
		await database.insert(ordersToProducts).values([
			{orderId: 1, productId: cable.id},
			{orderId: 1, productId: milk.id},
			{orderId: 2, productId: productOfAnotherOrder.id},
		]);

		expect(await orderRepository.findWithProducts(1)).toEqual({id: 1, products: [cable, milk]});
	});

	it('finds an order without products', async () => {
		await database.insert(orders).values({id: 1});

		expect(await orderRepository.findWithProducts(1)).toEqual({id: 1, products: []});
	});

	it('finds nothing when the order does not exist', async () => {
		expect(await orderRepository.findWithProducts(9999)).toBeUndefined();
	});
});
