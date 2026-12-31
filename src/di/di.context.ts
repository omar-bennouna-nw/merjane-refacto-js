import {asClass, asValue} from 'awilix';
import {type FastifyBaseLogger, type FastifyInstance} from 'fastify';
import {type INotificationService} from '@/services/notifications.port.js';
import {NotificationService} from '@/services/impl/notification.service.js';
import {type Database} from '@/db/type.js';
import {type IOrderRepository} from '@/repositories/order.repository.port.js';
import {type IProductRepository} from '@/repositories/product.repository.port.js';
import {OrderRepository} from '@/repositories/impl/order.repository.js';
import {ProductRepository} from '@/repositories/impl/product.repository.js';
import {OrderService} from '@/services/impl/order.service.js';
import {ProductService} from '@/services/impl/product.service.js';

declare module '@fastify/awilix' {

	interface Cradle { // eslint-disable-line @typescript-eslint/consistent-type-definitions
		logger: FastifyBaseLogger;
		db: Database;
		ns: INotificationService;
		orderRepository: IOrderRepository;
		productRepository: IProductRepository;
		orderService: OrderService;
		productService: ProductService;
	}
}

export async function configureDiContext(
	server: FastifyInstance,
): Promise<void> {
	server.diContainer.register({
		logger: asValue(server.log),
	});
	server.diContainer.register({
		db: asValue(server.database),
	});
	server.diContainer.register({
		ns: asClass(NotificationService),
	});
	server.diContainer.register({
		orderRepository: asClass<IOrderRepository>(OrderRepository),
		productRepository: asClass<IProductRepository>(ProductRepository),
	});
	server.diContainer.register({
		orderService: asClass(OrderService),
		productService: asClass(ProductService),
	});
}
