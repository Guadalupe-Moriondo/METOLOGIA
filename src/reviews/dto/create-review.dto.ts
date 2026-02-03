<<<<<<< HEAD
import { IsString, IsNumber, Min, Max, IsOptional } from 'class-validator';

export class CreateReviewDto {

  @IsNumber()
  restaurantId: number;

  @IsOptional()
  @IsNumber()
  productId?: number;

  @IsNumber()
  @Min(1)
  @Max(5)
  rating: number;

  @IsString()
  comment: string;
}
=======
import * as yup from 'yup';

export const createReviewSchema = yup.object().shape({
  calificacion: yup
    .number()
    .required('La calificación es obligatoria')
    .min(1, 'Minimo 1')
    .max(5, 'Maximo 5'),
  comentario: yup.string().required('El comentario es obligatorio').max(1000),
});

export type CreateReviewDto = yup.InferType<typeof createReviewSchema>;
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
