import type {IProduct, Product} from '~/models/Product'
import {type IParams, ProductService} from '~/utils/services/ProductService'

export const useProducts = () => {
    const products = ref<Product[]>([])
    const currentPage = ref<number>(1)
    const error = ref<string | null>(null)

    const productService = new ProductService('https://test-task-api.tapir.ws/products')

    const fetchProducts = async (params: IParams): Promise<any> => {
        error.value = null
        try {
            const [data, page] = await productService.getAll(params);
            currentPage.value = page
            products.value.push(...data);
        } catch (err: any) {
            error.value = err.message
        }
    }

    return {
        products: (products),
        error: (error),
        currentPage: (currentPage),

        fetchProducts
    }
}
