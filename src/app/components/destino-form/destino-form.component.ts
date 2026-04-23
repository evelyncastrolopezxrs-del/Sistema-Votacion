import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';

function validacionLongitudMinima(longitud: number) {
  return (control: AbstractControl) => {
    const valor = control.value || '';
    return valor.length >= longitud 
      ? null 
      : { longitudMinima: { 
          longitudRequerida: longitud, 
          longitudActual: valor.length 
        }};
  };
}

@Component({
  selector: 'app-destino-form',
  templateUrl: './destino-form.component.html',
  styleUrls: ['./destino-form.component.css']
})
export class DestinoFormComponent {
  @Output() destinoAgregado = new EventEmitter<any>();

  destinoForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.destinoForm = this.fb.group({
      nombre: ['', [
        Validators.required,  
        validacionLongitudMinima(3)  
      ]],
      descripcion: ['', [
        Validators.required,
        validacionLongitudMinima(10)
      ]]
    });
  }

  onSubmit() {
    if (this.destinoForm.valid) {
      const nuevoDestino = {
        id: Date.now().toString(),
        nombre: this.destinoForm.value.nombre,
        descripcion: this.destinoForm.value.descripcion,
        votosFavor: 0,
        votosContra: 0
      };

      this.destinoAgregado.emit(nuevoDestino);
      this.destinoForm.reset();
    }
  }
}