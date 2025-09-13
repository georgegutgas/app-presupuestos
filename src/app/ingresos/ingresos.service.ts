import { EventEmitter, Injectable } from '@angular/core';
import { Ingreso } from './ingresos.model';

@Injectable({
  providedIn: 'root'
})
export class IngresosService {

  ingresos: Ingreso[] = [
    new Ingreso('Salario', 4000),
    new Ingreso('Venta Coche', 500)
  ];

  detalleIngresosEmitter = new EventEmitter<Ingreso>();

  agregarIngreso(ingreso: Ingreso) {
    this.ingresos.push(ingreso);
  }

  eliminar(ingreso: Ingreso) {
    const indice: number = this.ingresos.indexOf(ingreso);
    this.ingresos.splice(indice, 1);
  }
}
