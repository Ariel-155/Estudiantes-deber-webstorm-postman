"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstudiantesService = void 0;
const common_1 = require("@nestjs/common");
const estudiante_entity_1 = require("./estudiante.entity");
let EstudiantesService = class EstudiantesService {
    listaEstudiantes = [
        new estudiante_entity_1.Estudiante(1, 'Ariel', 21, 'Sistemas', 9.5),
        new estudiante_entity_1.Estudiante(2, 'Elena', 19, 'Medicina', 8.0),
        new estudiante_entity_1.Estudiante(3, 'Carlos', 23, 'Sistemas', 6.2),
    ];
    obtenerTodos() {
        return this.listaEstudiantes;
    }
    buscarPorId(id) {
        const estudiante = this.listaEstudiantes.find((est) => est.id === id);
        if (!estudiante) {
            throw new common_1.NotFoundException(`Estudiante con id ${id} no fue encontrado`);
        }
        return estudiante;
    }
    crear(nuevo) {
        this.listaEstudiantes.push(nuevo);
        return { mensaje: 'Estudiante agregado con éxito', estudiante: nuevo };
    }
};
exports.EstudiantesService = EstudiantesService;
exports.EstudiantesService = EstudiantesService = __decorate([
    (0, common_1.Injectable)()
], EstudiantesService);
//# sourceMappingURL=estudiantes.service.js.map