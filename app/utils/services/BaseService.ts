export abstract class BaseService {
    protected baseUrl: string

    protected constructor(baseUrl: string) {
        this.baseUrl = baseUrl
    }

    protected async useFetchWrapper<T>(params?: any): Promise<T> {
        const {data, error} = await useFetch(this.baseUrl, {
            query: {...params},
            server: true,
            immediate: true,
        })

        if (error.value) {
            throw new Error(error.value.message || 'Request failed')
        }
        return data.value as T
    }

    abstract getAll<T>(params: any): Promise<any>
}