<<<<<<< HEAD
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany
} from 'typeorm';
import { Restaurant } from '../../restaurants/entities/restaurant.entity';
import { Review } from '../../reviews/entities/review.entity';
@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'float', default: 0 })
  rating: number;


  @ManyToOne(() => Restaurant, (restaurant) => restaurant.products, {
    onDelete: 'CASCADE',
  })
  restaurant: Restaurant;

  @OneToMany(() => Review, (review) => review.product)
  reviews: Review[];
=======
import {Entity,PrimaryGeneratedColumn,Column,OneToMany,ManyToOne,} from 'typeorm';
import { OrderItem } from '../../order-items/entities/order-item.entity';
import { User } from '../../users/entities/user.entity';
import { Favorite } from 'src/favorites/entities/favorite.entity';


@Entity('products')
export class Product {
  @PrimaryGeneratedColumn({ name: 'idProduct' })
  idProduct: number;

  @Column({ name: 'nombre' })
  nombre: string;

  @Column({ name: 'precio', type: 'decimal', precision: 10, scale: 2 })
  precio: number;

  @Column({ name: 'descripcion' })
  descripcion: string;

  @Column({ name: 'stock' })
  stock: number;

  @Column({ name: 'imagen', nullable: true })
  imagen: string;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.producto)
  orderItems: OrderItem[];

  @ManyToOne(() => User, (user) => user.productos)
  usuario: User;
 @OneToMany(() => Favorite, (favorite) => favorite.producto)
  favoritos: Favorite[];


>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
}
