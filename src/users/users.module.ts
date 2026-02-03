<<<<<<< HEAD
import { Module } from '@nestjs/common';
=======
import { Module, forwardRef } from '@nestjs/common';
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
<<<<<<< HEAD
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from '../auth/jwt.strategy';
=======
import { RestaurantsModule } from '../restaurants/restaurants.module';
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
<<<<<<< HEAD
    JwtModule.register({
      secret: 'JWT_SECRET_KEY',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  providers: [UsersService, JwtStrategy],
  controllers: [UsersController],
  exports: [UsersService],
})
export class UsersModule {}
=======
    forwardRef(() => RestaurantsModule), // Usa forwardRef aquí
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
