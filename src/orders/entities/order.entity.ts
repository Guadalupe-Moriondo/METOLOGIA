<<<<<<< HEAD
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Restaurant } from '../../restaurants/entities/restaurant.entity';      
import { OrderStatus } from '../order-status.enum';  
import { OrderItem } from './order-item.entity';
import { OneToMany } from 'typeorm';
import { Payment } from '../../payments/entities/payment.entity';
import { Address } from '../../addresses/entities/address.entity';
@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;
  
  @Column('decimal')
  total: number;

  @Column()
  deliveryStreet: string;

  @Column()
  deliveryCity: string;

  @Column()
  deliveryState: string;

  @Column()
  deliveryZipCode: string;


  @ManyToOne(() => User, user => user.orders)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Restaurant)
  @JoinColumn({ name: 'restaurant_id' })
  restaurant: Restaurant;

  @ManyToOne(() => User, user => user.driverOrders, { nullable: true })
  @JoinColumn({ name: 'driver_id' })
  driver: User;


  @ManyToOne(() => User)
  @JoinColumn({ name: 'vendor_id' })
  vendor: User;

  
  @OneToMany(() => OrderItem, item => item.order)
  items: OrderItem[];

  @OneToMany(() => Payment, payment => payment.order)
  payments: Payment[];

  
  @ManyToOne(() => Address, { eager: true })
  address: Address;

   
=======
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Driver } from 'src/drivers/entities/driver.entity';
import { OrderItem } from 'src/order-items/entities/order-item.entity';

export enum EstadoOrden {
  PENDIENTE = 'pendiente',
  EN_PREPARACION = 'en_preparacion',
  EN_CAMINO = 'en_camino',
  ENTREGADA = 'entregada',
  CANCELADA = 'cancelada',
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn({ name: 'idOrden' })
  id: number;

  @Column('decimal', { precision: 10, scale: 2 })
  precioTotal: number;

  @Column({
    type: 'enum',
    enum: EstadoOrden,
    default: EstadoOrden.PENDIENTE,
  })
  estado: EstadoOrden;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha: Date;

  @Column({ name: 'idUsuario' })
  idUsuario: number;

  @ManyToOne(() => User, (user) => user.ordenes)
  @JoinColumn({ name: 'idUsuario' })
  usuario: User;
  @ManyToOne(() => Driver, (driver) => driver.pedidos, { nullable: true })
  driver: Driver;
  @OneToMany(() => OrderItem, (orderItem) => orderItem.orden, {
    cascade: true,
    eager: true,
  })
  orderItems: OrderItem[];
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
}
