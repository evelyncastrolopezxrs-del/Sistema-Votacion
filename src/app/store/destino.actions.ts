import { createAction, props } from '@ngrx/store';
import { Destino } from '../models/destino.model';

export const agregarDestino = createAction(
  '[Destino] Agregar Destino',
  props<{ destino: Destino }>()
);

export const borrarDestino = createAction(
  '[Destino] Borrar Destino',
  props<{ id: string }>()
);

export const votoFavor = createAction(
  '[Destino] Voto Favor',
  props<{ id: string }>()
);

export const votoContra = createAction(
  '[Destino] Voto Contra',
  props<{ id: string }>()
);