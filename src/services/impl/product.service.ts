import {type INotificationService} from '../notifications.port.js';
import {decideOrderedProduct} from '@/domain/product/decide-ordered-product.js';
import {type ProductNotification} from '@/domain/product/product-policy.js';
import {type Product} from '@/domain/product/product.js';
import {type IProductRepository} from '@/repositories/product.repository.port.js';

type Dependencies = {
	ns: INotificationService;
	productRepository: IProductRepository;
};

export class ProductService {
	private readonly notificationService: INotificationService;
	private readonly productRepository: IProductRepository;

	public constructor({ns, productRepository}: Dependencies) {
		this.notificationService = ns;
		this.productRepository = productRepository;
	}

	public async processOrderedProduct(product: Product): Promise<void> {
		const {available, notification} = decideOrderedProduct(product, new Date());

		if (available !== product.available) {
			await this.productRepository.updateAvailable(product.id, available);
		}

		if (notification) {
			this.notify(product.name, notification);
		}
	}

	private notify(productName: string, notification: ProductNotification): void {
		switch (notification.type) {
			case 'DELAY': {
				this.notificationService.sendDelayNotification(notification.leadTime, productName);
				break;
			}

			case 'OUT_OF_STOCK': {
				this.notificationService.sendOutOfStockNotification(productName);
				break;
			}

			case 'EXPIRATION': {
				// The date is only missing on inconsistent data. It is passed as is: the notification contract must not change.
				// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
				this.notificationService.sendExpirationNotification(productName, notification.expiryDate!);
				break;
			}
		}
	}
}
