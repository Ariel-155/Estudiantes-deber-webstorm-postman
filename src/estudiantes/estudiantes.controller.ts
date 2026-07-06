import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';
import { Estudiante } from './estudiante.entity';

@Controller('estudiantes') // La ruta base será http://localhost:3000/estudiantes
export class EstudiantesController {
  constructor(private readonly estudiantesService: EstudiantesService) {}

  // 1. GET para obtener todos
  @Get()
  getEstudiantes() {
    return this.estudiantesService.obtenerTodos();
  }

  // 2. GET para buscar por ID (Ej: http://localhost:3000/estudiantes/1)
  @Get(':id')
  getEstudiantePorId(@Param('id') id: string) {
    return this.estudiantesService.buscarPorId(Number(id));
  }

  // 3. POST para recibir datos desde Postman y guardarlos en el arreglo
  @Post()
  crearEstudiante(@Body() nuevoEstudiante: Estudiante) {
    return this.estudiantesService.crear(nuevoEstudiante);
  }
}
