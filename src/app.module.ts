import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
<<<<<<< HEAD
import { ConfigModule, ConfigService } from '@nestjs/config';
=======
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
import { UsersModule } from './users/users.module';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { ReviewsModule } from './reviews/reviews.module';
<<<<<<< HEAD
import { AddressesModule } from './addresses/addresses.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.getOrThrow<string>('DB_HOST'),
        port: Number(config.getOrThrow<number>('DB_PORT')),
        username: config.getOrThrow<string>('DB_USER'),
        password: config.getOrThrow<string>('DB_PASSWORD'),
        database: config.getOrThrow<string>('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true, // SOLO desarrollo
        ssl: {
          rejectUnauthorized: false,
        },
      }),
    }),

    UsersModule,

    RestaurantsModule,

    ProductsModule,

    OrdersModule,

    ReviewsModule,

    AddressesModule,

    PaymentsModule,
  ],
})
export class AppModule {}

=======
import { typeOrmConfig } from './database/typeorm.config';
import { OrderItemsModule } from './order-items/order-items.module';
import { FavoritesModule } from './favorites/favorites.module';
import { DriversModule } from './drivers/drivers.module';
import { CartModule } from './cart/cart.module';
import { CartItemModule } from './cart-item/cart-item.module';
import { PaymentModule } from './payment/payment.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(typeOrmConfig),
    UsersModule, // UsersModule primero
    RestaurantsModule, // Luego RestaurantsModule
    ProductsModule,
    OrdersModule,
    ReviewsModule,
    OrderItemsModule,
    FavoritesModule,
    DriversModule,
    CartModule,
    CartItemModule,
    PaymentModule,
  ],
})
export class AppModule {}
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
