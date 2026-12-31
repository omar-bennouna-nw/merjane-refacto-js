import fastify, {type FastifyInstance} from 'fastify';
import {asValue} from 'awilix';
import {type LevelWithSilent} from 'pino';
import {CONFIG, type LogLevel} from './configuration/index.js';
import {awilixPlugin} from './di/awilix.plugin.js';
import {configureDiContext} from './di/di.context.js';
import shutdownPlugin from './shutdown/shutdown.plugin.js';
import {drizzlePlugin} from './db/drizzle.plugin.js';
import {orderController} from './controllers/order.controller.js';

/** The logger has no "notice" level: it is logged as "info". */
const LOGGER_LEVELS: Record<LogLevel, LevelWithSilent> = {
	error: 'error',
	warning: 'warn',
	notice: 'info',
	info: 'info',
	debug: 'debug',
};

export async function buildFastify(): Promise<FastifyInstance> {
	const server = fastify({logger: {level: LOGGER_LEVELS[CONFIG.get('log').level]}});

	await server.register(awilixPlugin());
	await server.register(drizzlePlugin);
	await server.register(shutdownPlugin);
	await server.register(configureDiContext);
	await server.register(orderController);

	server.addHook('onRequest', async request => {
		request.diScope.register({
			logger: asValue(request.log),
		});
	});
	return server;
}
