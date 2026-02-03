<<<<<<< HEAD
import { IsString, IsOptional } from 'class-validator';

export class CreateRestaurantDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  category: string;

  @IsString()
  address: string;
}
=======
// src/restaurants/dto/create-restaurant.dto.ts
import * as yup from 'yup';

// create-restaurant.dto.ts
export const createRestaurantSchema = yup.object().shape({
  nombre: yup.string().required('El nombre es obligatorio'),
  direccion: yup.string().required('La dirección es obligatoria'),
  categoria: yup.string().required('La categoría es obligatoria'),
  descripcion: yup.string().default(''),
  horarioApertura: yup.string().default('08:00'),
  horarioCierre: yup.string().default('22:00'),
  activo: yup.boolean().default(true),
  idUsuario: yup.number().required('El ID de usuario es obligatorio'),
});

export type CreateRestaurantDto = yup.InferType<typeof createRestaurantSchema>;
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
