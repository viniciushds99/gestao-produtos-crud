import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prismaService: PrismaService) {}

  async createProductService(data) {
    const productAlreadyExists = await this.prismaService.product.findUnique({
      where: {
        name: data.name,
      },
    });

    if (productAlreadyExists) throw new Error('Produto já está cadastrado!');

    return await this.prismaService.product.create({
      data: {
        ...data,
      },
    });
  }

  async listCategorysService() {
    return await this.prismaService.product.findMany({
      include: {
        category: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  async updateProductService(id, data) {
    return await this.prismaService.product.update({
      where: { id: id },
      data: {
        ...data,
      },
    });
  }

  async consultById(id) {
    return await this.prismaService.product.findUnique({
      where: {
        id: id,
      },
    });
  }

  async deleteProductService(id: number) {
    return await this.prismaService.product.delete({
      where: { id },
    });
  }
}
