import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { IngresosService } from '../ingresos/ingresos.service';
import { Ingreso } from '../ingresos/ingresos.model';
import { IngresosComponent } from "../ingresos/ingresos.component";
import { FormularioComponent } from "../formulario/formulario.component";

@Component({
  selector: 'app-presupuesto',
  imports: [CommonModule, IngresosComponent, FormularioComponent],
  templateUrl: './presupuesto.component.html',
  styleUrl: './presupuesto.component.css'
})
export class PresupuestoComponent {
  @Input() presupuestoTotal!: number;
  @Input() ingresoTotal!: number;
  @Input() egresoTotal!: number;
  @Input() porcentajeTotal!: number;

  totalIngresos: number = 4500;
  totalEgresos: number = 1100;
  resultado!: number;
  ingresos: Ingreso[] = [];

  constructor(private IngresosService: IngresosService){}

  ngOnInit() {
    this.ingresos = this.IngresosService.ingresos;
  }
}
