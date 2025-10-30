import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { CategorysService } from './categorys.service';
import { type CategoryDto } from './request/category';

@Controller('categorys')
export class CategorysController {
    constructor(private categoryService: CategorysService){}

    @Post('create')
    async createCategory(@Body() body: CategoryDto){
        return await this.categoryService.createCategoryService(body);
    }

    @Get('list')
    async listCategorys(){
        return await this.categoryService.listCategorysService();
    }

    @Delete(':id')
    async deleteCategory(@Param('id') id: string){
        return await this.categoryService.deleteCategoryService(parseInt(id));
    }
}
