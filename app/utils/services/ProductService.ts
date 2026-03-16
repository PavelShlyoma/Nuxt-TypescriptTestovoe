import {type IProduct, Product} from '~/models/Product'
import {BaseService} from '~/utils/services/BaseService'

export type IParams = {
    page?: number,
    limit?: number,
}

export class ProductService extends BaseService {
    constructor(baseUrl: string) {
        super(baseUrl)
    }


    async getAll(params?: IParams): Promise<any> {
        try {
            const res = await this.useFetchWrapper<any>(params)
            if (res.products.length === 0) {
                throw new Error('No products found')
            }
            const products: IProduct = res.products.map((product: IProduct) => new Product(product));
            return [products, res.currentPage];
        } catch (error) {
            console.error('Error fetching products:', error)
            return error
        }
    }
}