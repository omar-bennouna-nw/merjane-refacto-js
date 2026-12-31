import path from 'node:path';
import process from 'node:process';
import {defineConfig} from 'drizzle-kit';
import dotenv from 'dotenv';

const dotenvPath = process.env['CONFIG_PATH']
	? path.resolve(process.cwd(), process.env['CONFIG_PATH'])
	: undefined;
dotenv.config(dotenvPath ? {path: dotenvPath} : undefined);

const databaseUrl = process.env['DB_URI'];
if (!databaseUrl) {
	throw new Error('The DB_URI environment variable is required');
}

export default defineConfig({
	// Relative to the project root: drizzle-kit reads it as a glob, which does not accept Windows absolute paths.
	schema: './src/db/schema.ts',
	dialect: 'sqlite',
	dbCredentials: {
		url: databaseUrl,
	},
});
