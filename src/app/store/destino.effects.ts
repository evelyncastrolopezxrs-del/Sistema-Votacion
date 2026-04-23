import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { tap } from 'rxjs/operators';
import * as DestinoActions from './destino.actions';

@Injectable()
export class DestinoEffects {
  logActions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        DestinoActions.agregarDestino,
        DestinoActions.borrarDestino,
        DestinoActions.votoFavor,
        DestinoActions.votoContra
      ),
      tap(action => console.log('Action dispatched:', action))
    ),
    { dispatch: false }
  );

  constructor(private actions$: Actions) {}
}