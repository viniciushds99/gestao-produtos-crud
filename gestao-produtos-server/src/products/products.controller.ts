import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { type ProductDto } from './request/product';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private productService: ProductsService) {}

  @Post('create')
  async createProduct(@Body() body: ProductDto) {
    return await this.productService.createProductService(body);
  }

  @Get('list')
  async listProducts() {
    return await this.productService.listCategorysService();
  }

  @Get(':id')
  async getProductById(@Param('id') id: string){
    return await this.productService.consultById(parseInt(id));
  }

  @Put("/update/:id")
  async updateProductById(@Param('id') id: string, @Body() body: ProductDto){
    return await this.productService.updateProductService(parseInt(id), body);
  }

  @Delete(':id')
  async deleteProduct(@Param('id') id: string) {
    return await this.productService.deleteProductService(parseInt(id));
  }
}
