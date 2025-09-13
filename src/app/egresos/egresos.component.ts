import { Component, Input } from '@angular/core';
import { Egreso } from './egresos.model';
import { EgresosService } from './egresos.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-egresos',
  imports: [CommonModule],
  templateUrl: './egresos.component.html',
  styleUrl: './egresos.component.css'
})
export class EgresosComponent {
  @Input() ingresoTotal!: number;
  presupuesto!: number;
  egresos: Egreso[] = [];

  constructor(private egresosService: EgresosService){
    this.egresos = this.egresosService.egresos;
  }

  porcentaje(egresoValor: number) {
    return egresoValor / this.ingresoTotal;
  }

  eliminarRegistro(egreso: Egreso) {
    this.egresosService.eliminar(egreso);
  }


}
