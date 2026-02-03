<<<<<<< HEAD
import { PartialType } from '@nestjs/mapped-types';
import { CreateReviewDto } from './create-review.dto';

export class UpdateReviewDto extends PartialType(CreateReviewDto) {}
=======
import * as yup from 'yup';

export const updateReviewSchema = yup.object().shape({
  calificacion: yup.number().min(1, 'Minimo 1').max(5, 'Maximo 5').optional(),
  comentario: yup.string().max(1000, 'Maximo 1000 letras').optional(),
});

export type UpdateReviewDto = yup.InferType<typeof updateReviewSchema>;
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
