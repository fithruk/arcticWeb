import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const PORT = process.env.PORT ?? 3000;
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: process.env.CLIENT_URL!, credentials: true });
  await app.listen(PORT ?? 3000, () => {
    console.log(`Server has been started on port : ${PORT}`);
  });
}
bootstrap();
