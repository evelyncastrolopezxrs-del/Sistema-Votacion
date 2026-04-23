import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Destino } from '../../models/destino.model';
import { agregarDestino, borrarDestino, votoFavor, votoContra } from '../../store/destino.actions';

@Component({
  selector: 'app-destino-list',
  templateUrl: './destino-list.component.html',
  styleUrls: ['./destino-list.component.css']
})
export class DestinoListComponent {
  destinos$: Observable<Destino[]>;

  constructor(private store: Store<{ destinos: DestinoState }>) {
    this.destinos$ = store.select(state => state.destinos.destinos);
  }

  onDestinoAgregado(nuevoDestino: any) {
    this.store.dispatch(agregarDestino({ destino: nuevoDestino }));
  }

  onVotoFavor(id: string) {
    this.store.dispatch(votoFavor({ id }));
  }

  onVotoContra(id: string) {
    this.store.dispatch(votoContra({ id }));
  }

  onBorrarDestino(id: string) {
    this.store.dispatch(borrarDestino({ id }));
  }
}

interface DestinoState {
  destinos: Destino[];
}