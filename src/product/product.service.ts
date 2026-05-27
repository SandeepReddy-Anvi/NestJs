import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {

    private product = [
        { id: 1, name: "mobile", price: 2000 },
        { id: 2, name: "obile", price: 200 },
        { id: 3, name: "mbile", price: 500 },
    ];
    getProduct() {
        return this.product;
    }
getProductById(id: number) {
    return this.product.find((product) =>
         product.id === id);

}
}
