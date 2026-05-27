import { Controller, Get, Param } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
    constructor(private readonly prductService: ProductService) {}
    @Get()
    getproducts(){
        return this.prductService.getProduct();
    }
    @Get(':id')
    getproduct( @Param('id') id: string){
        return this.prductService.getProductById(Number(id));
    }
}
