import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DestinoFormComponent } from './components/destino-form/destino-form.component';
import { DestinoListComponent } from './components/destino-list/destino-list.component';
import { destinoReducer } from './store/destino.reducer';
import { DestinoEffects } from './store/destino.effects';

@NgModule({
  declarations: [
    AppComponent,
    DestinoFormComponent,
    DestinoListComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    StoreModule.forRoot({ destinos: destinoReducer }),
    EffectsModule.forRoot([DestinoEffects])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }