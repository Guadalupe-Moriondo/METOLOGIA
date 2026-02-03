<<<<<<< HEAD
import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../users/current-user.decorator';
=======
import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Delete,
  BadRequestException,
} from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import * as createReviewDto from './dto/create-review.dto';
import * as updateReviewDto from './dto/update-review.dto';
import * as yup from 'yup';
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

<<<<<<< HEAD
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateReviewDto,@CurrentUser() user: any,) {
    return this.reviewsService.create(dto,user.userId);
=======
  @Post()
  async create(@Body() body: createReviewDto.CreateReviewDto) {
    try {
      const data = await createReviewDto.createReviewSchema.validate(body, {
        abortEarly: false,
        stripUnknown: true,
      });
      return this.reviewsService.create(data);
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        throw new BadRequestException({
          statusCode: 400,
          message: 'Error',
          errors: error.errors,
        });
      }
      throw error;
    }
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
  }

  @Get()
  findAll() {
    return this.reviewsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reviewsService.findOne(+id);
  }

<<<<<<< HEAD
  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
  @Param('id') id: string,
  @Body() dto: UpdateReviewDto,
  @CurrentUser() user: any,
  ) {
  return this.reviewsService.update(+id, dto, user.userId);
  }
  
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: any) {
  return this.reviewsService.remove(+id, user.userId);
}

=======
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() body: updateReviewDto.UpdateReviewDto,
  ) {
    try {
      const data = await updateReviewDto.updateReviewSchema.validate(body, {
        abortEarly: false,
        stripUnknown: true,
      });
      return this.reviewsService.update(+id, data);
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        throw new BadRequestException({
          statusCode: 400,
          message: 'Error',
          errors: error.errors,
        });
      }
      throw error;
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reviewsService.remove(+id);
  }
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
}
