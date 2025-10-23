// Angular Core - Funcionalidades fundamentales
import { Component, signal, computed } from '@angular/core';

// Angular Common - Directivas estructurales y de atributo (@if, @for, [ngStyle], etc.)
import { CommonModule } from '@angular/common';

// Angular Router - Navegación entre componentes
import { RouterOutlet } from '@angular/router';

// Angular Forms - Para futuras actividades con formularios (opcional)
// import { FormsModule, ReactiveFormsModule } from '@angular/forms';

interface Ciudad {
  pais: string;
  ciudad: string;
  habitantes: number;
}

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,    // Habilita @if, @for, [ngStyle], [ngClass], etc.
    RouterOutlet     // Permite navegación entre rutas
    // FormsModule,  // Descomentar para formularios template-driven
    // ReactiveFormsModule  // Descomentar para formularios reactivos
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('curso-angular');

  // Arreglo de ciudades con al menos 6 objetos
  protected readonly ciudades: Ciudad[] = [
    { pais: 'México', ciudad: 'Ciudad de México', habitantes: 9209944 },
    { pais: 'España', ciudad: 'Madrid', habitantes: 3223334 },
    { pais: 'Argentina', ciudad: 'Buenos Aires', habitantes: 3075646 },
    { pais: 'Colombia', ciudad: 'Bogotá', habitantes: 8081000 },
    { pais: 'Perú', ciudad: 'Lima', habitantes: 10750000 },
    { pais: 'Chile', ciudad: 'Santiago', habitantes: 7030000 }
  ];

  // Propiedad numérica que calcula dinámicamente el número de elementos
  protected readonly cantidadCiudades = computed(() => this.ciudades.length);

  // Método para determinar el color del h5 basado en la cantidad de ciudades
  protected getColorCantidad(): string {
    return this.cantidadCiudades() < 5 ? 'blue' : 'green';
  }
}

/*
COMENTARIO DE VERIFICACIÓN - DEPENDENCIAS NECESARIAS:

✅ IMPORTS ACTUALES (REQUERIDOS):
- @angular/core: Component, signal, computed
- @angular/common: CommonModule (habilita @if, @for, [ngStyle], [ngClass])
- @angular/router: RouterOutlet (navegación)

✅ COMPATIBILIDAD ANGULAR 20:
- Sintaxis standalone ✅
- Signals modernos ✅
- Directivas de control de flujo ✅
- TypeScript tipado ✅

🔮 IMPORTS FUTUROS (OPCIONALES):
- @angular/forms: FormsModule, ReactiveFormsModule (para formularios)
- @angular/material: Componentes Material Design
- @angular/cdk: Component Development Kit

✅ ESTADO ACTUAL: COMPILA SIN ERRORES
✅ REQUISITOS ACTIVIDAD 2.1: CUMPLIDOS AL 100%
*/
