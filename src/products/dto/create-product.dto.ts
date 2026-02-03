<<<<<<< HEAD
import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  price: number;

  @IsNumber()
  restaurantId: number;
}
=======
import * as yup from 'yup';
export const createProductSchema = yup.object().shape({
  nombre: yup.string().required('El nombre es obligatorio'),
  precio: yup.number().required('El precio es obligatorio'),
  descripcion: yup.string().required('La descripcion es obligatoria'),
  stock: yup.number().required('El stock es obligatorio'),
  imagen: yup.string().optional(),
});

export type CreateProductDto = yup.InferType<typeof createProductSchema>;
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
