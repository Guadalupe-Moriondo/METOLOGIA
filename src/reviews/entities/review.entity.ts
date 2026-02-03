<<<<<<< HEAD
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Restaurant } from '../../restaurants/entities/restaurant.entity';
import { Product } from '../../products/entities/product.entity';

@Entity()
=======
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Restaurant } from '../../restaurants/entities/restaurant.entity';
import { User } from '../../users/entities/user.entity';

@Entity('reviews')
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

<<<<<<< HEAD
  @Column('int')
  rating: number;

  @Column('text')
  comment: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => User, user => user.reviews)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Restaurant, restaurant => restaurant.reviews)
  @JoinColumn({ name: 'restaurant_id' })
  restaurant: Restaurant;

  @ManyToOne(() => Product, product => product.reviews, { nullable: true })
  @JoinColumn({ name: 'product_id' })
  product: Product;
=======
  @Column()
  calificacion: number;

  @Column({ length: 1000 })
  comentario: string;

  @ManyToOne(() => Restaurant, (restaurant) => restaurant.reviews)
  restaurant: Restaurant;

  @ManyToOne(() => User)
  usuario: User;
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
}
