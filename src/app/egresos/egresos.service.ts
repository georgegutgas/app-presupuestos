import { EventEmitter, Injectable } from '@angular/core';
import { Egreso } from './egresos.model';

@Injectable({
  providedIn: 'root'
})
export class EgresosService {

  egresos: Egreso[] = [
    new Egreso('Renta Depto.', 900),
    new Egreso('Ropa', 200)
  ];

  detalleEgresosEmmiter = new EventEmitter<Egreso>();

  agregarEgreso(egreso: Egreso) {
    this.egresos.push(egreso);
  }

  eliminar(egreso: Egreso) {
    const indice: number = this.egresos.indexOf(egreso);
    // console.log(indice);
    this.egresos.splice(indice, 1);
  }

}
