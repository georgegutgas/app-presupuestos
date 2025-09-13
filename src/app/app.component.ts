import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PresupuestoComponent } from "./presupuesto/presupuesto.component";
import { FormularioComponent } from "./formulario/formulario.component";
import { IngresosComponent } from "./ingresos/ingresos.component";
import { EgresosComponent } from "./egresos/egresos.component";
import { Ingreso } from './ingresos/ingresos.model';
import { Egreso } from './egresos/egresos.model';
import { EgresosService } from './egresos/egresos.service';
import { IngresosService } from './ingresos/ingresos.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PresupuestoComponent, FormularioComponent, IngresosComponent, EgresosComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  tituloPresupuesto = 'Presupuesto Disponible';

  ingresos: Ingreso[] = [];
  egresos: Egreso[] = [];

  constructor(
    private egresosService: EgresosService,
    private ingresosService: IngresosService
  ) {
    this.ingresos = this.ingresosService.ingresos;
    this.egresos = this.egresosService.egresos;
  }

  getIngresoTotal() {
    let ingresoTotal: number = 0;
    this.ingresos.forEach(ingreso => {
      ingresoTotal += ingreso.valor;
    });
    return ingresoTotal;
  }

  getEgresoTotal(){
    let egresoTotal: number = 0;
    this.egresos.forEach(egreso => {
      egresoTotal += egreso.valor;
    });
    return egresoTotal;
  }

  getPorcentajeTotal() {
    return this.getEgresoTotal() / this.getIngresoTotal();
  }

  getPresupuestoTotal() {
    return this.getIngresoTotal() - this.getEgresoTotal();
  }
}
