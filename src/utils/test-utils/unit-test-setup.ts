import {UNIT_TEST_DB_PREFIX, cleanAllLooseDatabases} from './database-tools.js';

export async function setup(): Promise<void> {
	await cleanAllLooseDatabases(UNIT_TEST_DB_PREFIX);
}

export async function teardown(): Promise<void> {
	await cleanAllLooseDatabases(UNIT_TEST_DB_PREFIX);
}
