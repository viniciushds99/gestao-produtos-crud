import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { ProductsService } from './products/products.service';
import { ProductsController } from './products/products.controller';
import { ProductsModule } from './products/products.module';
import { CategorysService } from './categorys/categorys.service';
import { CategorysController } from './categorys/categorys.controller';
import { CategorysModule } from './categorys/categorys.module';

@Module({
  imports: [AuthModule, ProductsModule, CategorysModule],
  controllers: [ProductsController, CategorysController],
  providers: [PrismaService, ProductsService, CategorysService],
})
export class AppModule {}
