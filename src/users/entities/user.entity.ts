<<<<<<< HEAD
import {Entity,PrimaryGeneratedColumn,Column,OneToMany,} from 'typeorm';
import { UserRole } from '../user-role.enum';
import { Review } from '../../reviews/entities/review.entity';
import { Order } from '../../orders/entities/order.entity';
import { Address } from '../../addresses/entities/address.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;


  @Column({ unique: true })
  email: string;

  @Column({ select: false })
=======
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Review } from '../../reviews/entities/review.entity';
import { Order } from '../../orders/entities/order.entity';
import { Restaurant } from '../../restaurants/entities/restaurant.entity';
import { Product } from '../../products/entities/product.entity';
import { Favorite } from 'src/favorites/entities/favorite.entity';
import { Cart } from '../../cart/entities/cart.entity';

export enum UserRole {
  CLIENTE = 'cliente',
  VENDEDOR = 'vendedor',
  REPARTIDOR = 'repartidor',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn({ name: 'idUsuario' })
  id: number;

  @Column({ length: 50 })
  nombre: string;

  @Column({ length: 100, unique: true })
  email: string;

  @Column({ length: 100 })
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
<<<<<<< HEAD
    default: UserRole.USER,
  })
  role: UserRole;

  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];

  @OneToMany(() => Order, order => order.driver)
  driverOrders: Order[];

  @OneToMany(() => Address, address => address.user)
  addresses: Address[];

  @OneToMany(() => Review, review => review.user)
  reviews: Review[];
=======
    default: UserRole.CLIENTE,
  })
  rol: UserRole;

  @OneToMany(() => Review, (review) => review.usuario)
  resenas: Review[];

  @OneToMany(() => Order, (order) => order.usuario)
  ordenes: Order[];

  @OneToMany(() => Restaurant, (restaurant) => restaurant.usuario)
  restaurantes: Restaurant[];

  @OneToMany(() => Product, (product) => product.usuario)
  productos: Product[];

  @OneToMany(() => Favorite, (favorite) => favorite.usuario)
  favoritos: Favorite[];

  @OneToMany(() => Cart, (cart) => cart.usuario)
  carritos: Cart[];
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
}
