<<<<<<< HEAD
import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { CurrentUser } from '../users/current-user.decorator';
import { AddOrderItemDto } from './dto/add-order-item.dto';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user-role.enum';


@UseGuards(JwtAuthGuard, RolesGuard)
=======
import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Delete,
  Patch,
  BadRequestException,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import * as createOrderDto from './dto/create-order.dto';
import * as updateOrderDto from './dto/update-order.dto';
import * as yup from 'yup';
import { UpdateOrderDto } from './dto/update-order.dto';

>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
<<<<<<< HEAD
  create(
    @Body() dto: CreateOrderDto,
    @CurrentUser() user: any,
  ) {
    return this.ordersService.create(dto, user.userId);
  }

  @Get()
  findAll(@CurrentUser() user: any) {
    return this.ordersService.findAllByRole(user);
=======
  async create(@Body() body: createOrderDto.CreateOrderDto) {
    try {
      const data = await createOrderDto.createOrderSchema.validate(body, {
        abortEarly: false,
        stripUnknown: true,
      });
      return this.ordersService.create(data);
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        throw new BadRequestException({
          statusCode: 400,
          message: 'Error en la validación',
          errors: error.errors,
        });
      }
      throw error;
    }
  }

  @Get()
  findAll() {
    return this.ordersService.findAll();
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(+id);
  }

<<<<<<< HEAD
  @Roles(UserRole.DRIVER)
  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateOrderDto,
    @CurrentUser() user: any,
  ) {
    return this.ordersService.updateStatus(+id, dto, user);
=======
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() body: updateOrderDto.UpdateOrderDto,
  ) {
    try {
      const data = await updateOrderDto.updateOrderSchema.validate(body, {
        abortEarly: false,
        stripUnknown: true,
      });
      return this.ordersService.update(+id, data);
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        throw new BadRequestException({
          statusCode: 400,
          message: 'Error en la validación',
          errors: error.errors,
        });
      }
      throw error;
    }
  }

  @Patch(':id')
  patch(
    @Param('id') id: string,
    @Body() updateOrderDto: Partial<UpdateOrderDto>,
  ) {
    return this.ordersService.update(+id, updateOrderDto);
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ordersService.remove(+id);
  }
<<<<<<< HEAD

  @Post(':id/items')
addItem(
  @Param('id') orderId: string,
  @Body() dto: AddOrderItemDto,
  @CurrentUser() user: any,
) {
  return this.ordersService.addItem(+orderId, dto, user.userId);
}


 @Delete(':id/items/:itemId')
removeItem(
  @Param('id') orderId: string,
  @Param('itemId') itemId: string,
  @CurrentUser() user: any,
) {
  return this.ordersService.removeItem(
    +orderId,
    +itemId,
    user.userId,
  );
}

=======
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
}
