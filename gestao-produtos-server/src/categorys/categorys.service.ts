import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CategorysService {
    constructor(private prismaService: PrismaService){}

    async createCategoryService (data){
        const categoryAlreadyExists = await this.prismaService.category.findUnique({
      where: {
        name: data.name
      },
    });
        if(categoryAlreadyExists)
            throw new Error('Categoria já está cadastrada!');

        return await this.prismaService.category.create({
            data: {
                ...data
            }
        })
    }

    async listCategorysService(){
        return await this.prismaService.category.findMany();
    }

    async deleteCategoryService(id: number){
        return await this.prismaService.category.delete({
            where: {id}
        })
    }
}
