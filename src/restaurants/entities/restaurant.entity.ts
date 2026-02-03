import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
<<<<<<< HEAD
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Order } from '../../orders/entities/order.entity';
import { Product } from '../../products/entities/product.entity';
import { Review } from '../../reviews/entities/review.entity';
import { User } from '../../users/entities/user.entity';

@Entity()
export class Restaurant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column()
  category: string;

  @Column()
  address: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'float', default: 0 })
  rating: number;

  @OneToMany(() => Order, (order) => order.restaurant)
  orders: Order[];

  @OneToMany(() => Product, (product) => product.restaurant)
  products: Product[];

  @OneToMany(() => Review, (review) => review.restaurant)
  reviews: Review[];

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'owner_id' })
  owner: User;

  
=======
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Review } from 'src/reviews/entities/review.entity';

@Entity('restaurants')
export class Restaurant {
  @PrimaryGeneratedColumn({ name: 'idRestaurante' })
  id: number;

  @Column({ name: 'idUsuario' })
  idUsuario: number;

  @ManyToOne(() => User, (user) => user.restaurantes)
  @JoinColumn({ name: 'idUsuario' })
  usuario: User;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ length: 200 })
  direccion: string;

  @Column({ length: 50 })
  categoria: string;

  @Column({ length: 5 })
  horarioApertura: string;

  @Column({ length: 5 })
  horarioCierre: string;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @OneToMany(() => Review, (review) => review.restaurant)
  reviews: Review[];
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
}
