export interface IProduct {
    id: number
    name: string
    image: string
    price: number
}

export class Product implements IProduct {
    id: number
    name: string
    image: string
    price: number

    constructor(data: IProduct) {
        this.id = data.id
        this.name = data.name
        this.image = data.image
        this.price = data.price
    }

    get formattedPrice(): string {
        return new Intl.NumberFormat('ru-RU', {
            style: 'currency',
            currency: 'RUB',
            maximumSignificantDigits: 3
        }).format(this.price)
    }

    applyDiscount(discount: number): string {
        return new Intl.NumberFormat('ru-RU', {
            style: 'currency',
            currency: 'RUB',
            maximumSignificantDigits: 3
        }).format(Math.ceil(this.price * (1 - discount / 100)))
    }
}
