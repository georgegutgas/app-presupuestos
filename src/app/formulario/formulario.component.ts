import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IngresosService } from '../ingresos/ingresos.service';
import { EgresosService } from '../egresos/egresos.service';
import { Ingreso } from '../ingresos/ingresos.model';
import { Egreso } from '../egresos/egresos.model';

@Component({
  selector: 'app-formulario',
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {
  tipo: string = 'ingresoOperacion';
  descripcionInput: string | null = null;
  valorInput: number | null = null;

  constructor(
    private ingresosService: IngresosService, 
    private egresosService: EgresosService) {}

  tipoOperacion(event: Event) {
    const elementoSelect = event.target as HTMLSelectElement;
    this.tipo = elementoSelect.value;
  }

  agregarValor() {
    if(this.descripcionInput != null && this.valorInput != null) {
      if(this.tipo === 'ingresoOperacion') {
        this.ingresosService.ingresos.push(
          new Ingreso(this.descripcionInput, this.valorInput)
        );
      } else {
        this.egresosService.egresos.push(
          new Egreso(this.descripcionInput,this.valorInput)
        );
      }
    } else {
      alert("Ingresa un valor correcto");
    }
    
    this.descripcionInput = null;
    this.valorInput = null;

  }
}
