import { createReducer, on } from '@ngrx/store';
import { Destino } from '../models/destino.model';
import * as DestinoActions from './destino.actions';

export interface DestinoState {
  destinos: Destino[];
}

export const initialState: DestinoState = {
  destinos: []
};

export const destinoReducer = createReducer(
  initialState,
  on(DestinoActions.agregarDestino, (state, { destino }) => ({
    ...state,
    destinos: [...state.destinos, destino]
  })),
  on(DestinoActions.borrarDestino, (state, { id }) => ({
    ...state,
    destinos: state.destinos.filter(d => d.id !== id)
  })),
  on(DestinoActions.votoFavor, (state, { id }) => ({
    ...state,
    destinos: state.destinos.map(destino =>
      destino.id === id
        ? { ...destino, votosFavor: destino.votosFavor + 1 }
        : destino
    )
  })),
  on(DestinoActions.votoContra, (state, { id }) => ({
    ...state,
    destinos: state.destinos.map(destino =>
      destino.id === id
        ? { ...destino, votosContra: destino.votosContra + 1 }
        : destino
    )
  }))
);

export interface DestinoState {
  destinos: Destino[];
}
