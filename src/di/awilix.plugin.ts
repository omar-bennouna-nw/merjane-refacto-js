import {type Cradle, fastifyAwilixPlugin} from '@fastify/awilix';
import {createContainer} from 'awilix';
import {type FastifyPluginAsync} from 'fastify';
import fastifyPlugin from 'fastify-plugin';

export function awilixPlugin(): FastifyPluginAsync {
	return fastifyPlugin(async server => {
		await server.register(fastifyAwilixPlugin, {
			// Each server has its own container: once disposed on close, a container cannot be used again.
			container: createContainer<Cradle>({injectionMode: 'PROXY'}),
			disposeOnClose: true,
			disposeOnResponse: true,
		});
	});
}
