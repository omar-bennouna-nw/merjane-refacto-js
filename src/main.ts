import {install as sourceMapSupport} from 'source-map-support';
import {CONFIG} from './configuration/index.js';
import {buildFastify} from './fastify.js';

if (CONFIG.get('debug').sourcemap) {
	sourceMapSupport();
}

const server = await buildFastify();

await server.listen({host: '0.0.0.0', port: CONFIG.get('server').port});

console.log(`Available Routes:\n${server.printRoutes()}`);
