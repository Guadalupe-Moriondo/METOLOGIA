<<<<<<< HEAD
import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';
import { IsOptional, IsBoolean } from 'class-validator';

export class UpdateProductDto extends PartialType(CreateProductDto) {
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
=======
import * as yup from 'yup';

export const updateProductSchema = yup.object().shape({
  nombre: yup.string().required('El nombre no debe pasar los 20 caracteres'),
  precio: yup.number().required('El precio debe ser un numero'),
  descripcion: yup.string().required('La descripcion debe tener 50 caracteres'),
  stock: yup.number().required('El stock debe ser un numero'),
});

export type UpdateProductDto = yup.InferType<typeof updateProductSchema>;
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
