import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
<<<<<<< HEAD
  await app.listen(process.env.PORT ?? 3000);
=======

  // Habilita CORS
  app.enableCors({
    origin: 'http://localhost:5173', // Reemplaza con tu URL de frontend
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  await app.listen(3000);
>>>>>>> 51ec3175ca990d15940c8aecd7507184ae4fa90a
}
bootstrap();
