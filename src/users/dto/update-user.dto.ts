<<<<<<< HEAD
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {}
=======
import * as yup from 'yup';

export const updateUserSchema = yup.object({
  nombre: yup.string().max(100).optional(),
  email: yup.string().email('Email inválido').optional(),
  password: yup.string().min(6).optional(),
  rol: yup.string().oneOf(['cliente', 'repartidor', 'vendedor']).optional(),
});

export type UpdateUserDto = yup.InferType<typeof updateUserSchema>;
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
