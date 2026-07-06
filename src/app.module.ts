import { Module } from '@nestjs/common';
import { EstudiantesController } from './estudiantes/estudiantes.controller';
import { EstudiantesService } from './estudiantes/estudiantes.service';

@Module({
  imports: [],
  controllers: [EstudiantesController], // Aquí metes tu controlador
  providers: [EstudiantesService], // Aquí tu servicio
})
export class AppModule {}
