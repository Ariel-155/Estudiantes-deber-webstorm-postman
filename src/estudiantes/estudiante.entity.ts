export class Estudiante {
  id: number;
  nombre: string;
  edad: number;
  carrera: string;
  notaFinal: number;

  constructor(
    id: number,
    nombre: string,
    edad: number,
    carrera: string,
    notaFinal: number,
  ) {
    this.id = id;
    this.nombre = nombre;
    this.edad = edad;
    this.carrera = carrera;
    this.notaFinal = notaFinal;
  }
}
