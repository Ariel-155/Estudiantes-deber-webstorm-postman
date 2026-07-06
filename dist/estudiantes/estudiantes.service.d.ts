import { Estudiante } from './estudiante.entity';
export declare class EstudiantesService {
    private listaEstudiantes;
    obtenerTodos(): Estudiante[];
    buscarPorId(id: number): Estudiante;
    crear(nuevo: Estudiante): {
        mensaje: string;
        estudiante: Estudiante;
    };
}
