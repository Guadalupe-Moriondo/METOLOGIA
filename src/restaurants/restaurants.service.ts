import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
<<<<<<< HEAD
import { Repository, Like } from 'typeorm';
import { ForbiddenException } from '@nestjs/common';
import { Restaurant } from './entities/restaurant.entity';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
=======
import { Repository } from 'typeorm';
import { Restaurant } from './entities/restaurant.entity';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { UsersService } from 'src/users/users.service';
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectRepository(Restaurant)
<<<<<<< HEAD
    private readonly restaurantRepo: Repository<Restaurant>,
  ) {}

  create(dto: CreateRestaurantDto, ownerId: number) {
  const restaurant = this.restaurantRepo.create({
    ...dto,
    owner: { id: ownerId },
  });

  return this.restaurantRepo.save(restaurant);
  }


  findAll(search?: string) {
    if (search) {
      return this.restaurantRepo.find({
        where: [
          { name: Like(`%${search}%`) },
          { category: Like(`%${search}%`) },
        ],
      });
    }

    return this.restaurantRepo.find();
  }

  async findOne(id: number) {
    const restaurant = await this.restaurantRepo.findOne({
      where: { id },
      relations: ['products'],
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
=======
    private readonly restaurantRepository: Repository<Restaurant>,
    private readonly usersService: UsersService, // Solo necesitas UsersService
  ) {}

  // src/restaurants/restaurants.service.ts
  async create(createRestaurantDto: CreateRestaurantDto): Promise<Restaurant> {
    const restaurantData = {
      ...createRestaurantDto,
      horarioApertura: createRestaurantDto.horarioApertura || '08:00',
      horarioCierre: createRestaurantDto.horarioCierre || '22:00',
      activo: createRestaurantDto.activo !== false, // true por defecto
    };

    const restaurant = this.restaurantRepository.create(restaurantData);
    return this.restaurantRepository.save(restaurant);
  }

  async findAll(): Promise<Restaurant[]> {
    return await this.restaurantRepository.find();
  }

  async findOne(id: number): Promise<Restaurant> {
    const restaurant = await this.restaurantRepository.findOne({
      where: { id },
    });

    if (!restaurant) {
      throw new NotFoundException(`Restaurante con id ${id} no encontrado`);
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
    }

    return restaurant;
  }

<<<<<<< HEAD
  async update(id: number, dto: UpdateRestaurantDto) {
    const restaurant = await this.restaurantRepo.findOne({
      where: { id },
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    if (restaurant.owner.id !== userId) {
    throw new ForbiddenException();
    }


    Object.assign(restaurant, dto);
    return this.restaurantRepo.save(restaurant);
  }

  async remove(id: number) {
    const restaurant = await this.restaurantRepo.findOne({
      where: { id },
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    if (restaurant.owner.id !== userId) {
    throw new ForbiddenException();
    }


    await this.restaurantRepo.remove(restaurant);
    return { message: 'Restaurant deleted' };
=======
  async update(
    id: number,
    updateRestaurantDto: UpdateRestaurantDto,
  ): Promise<Restaurant> {
    const restaurant = await this.findOne(id);
    Object.assign(restaurant, updateRestaurantDto);
    return await this.restaurantRepository.save(restaurant);
  }

  async remove(id: number): Promise<void> {
    const result = await this.restaurantRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Restaurante con id ${id} no encontrado`);
    }
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
  }
}
