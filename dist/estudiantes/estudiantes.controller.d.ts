import { EstudiantesService } from './estudiantes.service';
import { Estudiante } from './estudiante.entity';
export declare class EstudiantesController {
    private readonly estudiantesService;
    constructor(estudiantesService: EstudiantesService);
    getEstudiantes(): Estudiante[];
    getEstudiantePorId(id: string): Estudiante;
    crearEstudiante(nuevoEstudiante: Estudiante): {
        mensaje: string;
        estudiante: Estudiante;
    };
}
