import {
  Controller,
  Get,
  Post,
  Body,
<<<<<<< HEAD
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';

import { RestaurantsService } from './restaurants.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user-role.enum';
import { CurrentUser } from '../users/current-user.decorator';

=======
  Param,
  Put,
  Delete,
  Patch,
  NotFoundException,
} from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import type { CreateRestaurantDto } from './dto/create-restaurant.dto';
import type { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { UsersService } from 'src/users/users.service';
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a

@Controller('restaurants')
export class RestaurantsController {
  constructor(
    private readonly restaurantsService: RestaurantsService,
<<<<<<< HEAD
  ) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.VENDOR)
  @Post()
  create(@Body() dto: CreateRestaurantDto,@CurrentUser() user: any,) {
    return this.restaurantsService.create(dto,user.userId);
  }

  @Get()
  findAll(@Query('search') search?: string) {
    return this.restaurantsService.findAll(search);
=======
    private readonly usersService: UsersService,
  ) {}

  @Post()
  async create(@Body() createRestaurantDto: CreateRestaurantDto) {
    const user = await this.usersService.findOne(createRestaurantDto.idUsuario);
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }
    return this.restaurantsService.create(createRestaurantDto);
  }

  @Get()
  findAll() {
    return this.restaurantsService.findAll();
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.restaurantsService.findOne(+id);
  }

<<<<<<< HEAD
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.VENDOR)
  @Patch(':id')
  update(
  @Param('id') id: string,
  @Body() dto: UpdateRestaurantDto,
  @CurrentUser() user: any,
  ) {
  return this.restaurantsService.update(+id, dto, user.sub);
}

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.VENDOR)
  @Delete(':id')
  remove(
    @Param('id') id: string,
    @CurrentUser() user: any,
  ) {
  return this.restaurantsService.remove(+id, user.sub);
}

=======
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateRestaurantDto: UpdateRestaurantDto,
  ) {
    return this.restaurantsService.update(+id, updateRestaurantDto);
  }

  @Patch(':id')
  patch(
    @Param('id') id: string,
    @Body() updateRestaurantDto: Partial<UpdateRestaurantDto>,
  ) {
    return this.restaurantsService.update(+id, updateRestaurantDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.restaurantsService.remove(+id);
  }
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
}
