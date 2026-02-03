<<<<<<< HEAD
import { PartialType } from '@nestjs/mapped-types';
import { CreateRestaurantDto } from './create-restaurant.dto';
import { IsOptional, IsBoolean, IsNumber } from 'class-validator';

export class UpdateRestaurantDto extends PartialType(CreateRestaurantDto) {
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsNumber()
  rating?: number;
}
=======
import * as yup from 'yup';

export const updateRestaurantSchema = yup.object().shape({
  nombre: yup.string().max(100, 'Maximo 100 letras').optional(),
  descripcion: yup.string().max(1000, 'Maximo 1000 letras').optional(),
  direccion: yup.string().max(200, 'Maximo 200 letras').optional(),
  categoria: yup.string().max(50, 'Maximo 50 letras').optional(),
  horarioApertura: yup.string().optional(),
  horarioCierre: yup.string().optional(),
  activo: yup.boolean().optional(),
});

export type UpdateRestaurantDto = yup.InferType<typeof updateRestaurantSchema>;
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
