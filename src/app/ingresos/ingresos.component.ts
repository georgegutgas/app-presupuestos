import { Component, Input } from '@angular/core';
import { IngresosService } from './ingresos.service';
import { Ingreso } from './ingresos.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ingresos',
  imports: [CommonModule],
  templateUrl: './ingresos.component.html',
  styleUrl: './ingresos.component.css'
})
export class IngresosComponent {
  ingresos:Ingreso[] = [];
  // @Input() ingreso!: Ingreso;

  constructor(private ingresosService: IngresosService){
    this.ingresos = this.ingresosService.ingresos;
  }

  eliminarRegistro(ingreso: Ingreso) {
    this.ingresosService.eliminar(ingreso);
  }
}
