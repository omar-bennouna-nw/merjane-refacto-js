import {
	describe, it, expect, beforeEach,
	afterEach,
} from 'vitest';
import {ProductRepository} from './product.repository.js';
import {products} from '@/db/schema.js';
import {type Database} from '@/db/type.js';
import {createDatabaseMock, cleanUp} from '@/utils/test-utils/database-tools.js';
import {buildProduct} from '@/utils/test-utils/product.fixture.js';

describe('ProductRepository', () => {
	let database: Database;
	let databaseName: string;
	let closeDatabase: () => void;
	let productRepository: ProductRepository;

	beforeEach(async () => {
		({databaseMock: database, databaseName, close: closeDatabase} = await createDatabaseMock());
		productRepository = new ProductRepository({db: database});
	});

	afterEach(async () => {
		closeDatabase();
		await cleanUp(databaseName);
	});

	it('only updates the stock of the given product', async () => {
		const cable = buildProduct({id: 1, name: 'USB Cable', available: 10});
		const dongle = buildProduct({id: 2, name: 'USB Dongle', available: 10});
		await database.insert(products).values([cable, dongle]);

		await productRepository.updateAvailable(cable.id, 9);

		const savedProducts = await database.select().from(products).orderBy(products.id);
		expect(savedProducts).toEqual([{...cable, available: 9}, dongle]);
	});
});
