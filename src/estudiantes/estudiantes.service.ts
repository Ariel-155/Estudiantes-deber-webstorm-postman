import { Injectable, NotFoundException } from '@nestjs/common'; // <-- Asegúrate de que esté así
import { Estudiante } from './estudiante.entity';

@Injectable()
export class EstudiantesService {
  private listaEstudiantes: Estudiante[] = [
    new Estudiante(1, 'Ariel', 21, 'Sistemas', 9.5),
    new Estudiante(2, 'Elena', 19, 'Medicina', 8.0),
    new Estudiante(3, 'Carlos', 23, 'Sistemas', 6.2),
  ];

  obtenerTodos(): Estudiante[] {
    return this.listaEstudiantes;
  }

  // AQUÍ ESTÁ EL REEMPLAZO COPIADO Y PEGADO:
  buscarPorId(id: number): Estudiante {
    const estudiante = this.listaEstudiantes.find((est) => est.id === id);

    if (!estudiante) {
      throw new NotFoundException(`Estudiante con id ${id} no fue encontrado`);
    }

    return estudiante;
  }

  crear(nuevo: Estudiante) {
    this.listaEstudiantes.push(nuevo);
    return { mensaje: 'Estudiante agregado con éxito', estudiante: nuevo };
  }
}
