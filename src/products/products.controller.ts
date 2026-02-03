import {
  Controller,
<<<<<<< HEAD
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';

import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CurrentUser } from '../users/current-user.decorator';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user-role.enum';

=======
  Post,
  Body,
  Get,
  Param,
  Put,
  Delete,
  BadRequestException,
  Patch,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import * as createProductDto from './dto/create-product.dto';
import * as updateProductDto from './dto/update-product.dto';
import * as yup from 'yup';
import { UpdateProductDto } from './dto/update-product.dto';
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

<<<<<<< HEAD
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.VENDOR)
  @Post()
  create(@Body() dto: CreateProductDto, @CurrentUser() user: any) {
    return this.productsService.create(dto,user.userId);
  }

  @Get()
  findAll(@Query('restaurantId') restaurantId?: string) {
  if (restaurantId) {
    return this.productsService.findByRestaurant(+restaurantId);
  }
  return this.productsService.findAll();
}


=======
  @Post()
  async create(@Body() body: createProductDto.CreateProductDto) {
    try {
      const data = await createProductDto.createProductSchema.validate(body, {
        abortEarly: false,
        stripUnknown: true,
      });
      return this.productsService.create(data);
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        throw new BadRequestException({
          statusCode: 400,
          message: 'Error de validación',
          errors: error.errors,
        });
      }
      throw error;
    }
  }

  @Get()
  findAll() {
    return this.productsService.findAll();
  }
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }

<<<<<<< HEAD
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.VENDOR)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
    @CurrentUser() user: any
  ) {
    return this.productsService.update(+id, dto,user.userId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.VENDOR)
  @Delete(':id')
  remove(@Param('id') id: string,@CurrentUser() user: any) {
    return this.productsService.remove(+id,user.userId);
  }
}

=======
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() body: updateProductDto.UpdateProductDto,
  ) {
    try {
      const data = await updateProductDto.updateProductSchema.validate(body, {
        abortEarly: false,
        stripUnknown: true,
      });
      return this.productsService.update(+id, data);
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        throw new BadRequestException({
          statusCode: 400,
          message: 'Error de validación',
          errors: error.errors,
        });
      }
      throw error;
    }
  }

  @Patch(':id')
  async patch(
    @Param('id') id: string,
    @Body() updateProductDto: Partial<UpdateProductDto>,
  ) {
    return this.productsService.update(+id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
