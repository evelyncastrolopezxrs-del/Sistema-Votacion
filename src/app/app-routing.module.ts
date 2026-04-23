import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DestinoListComponent } from './components/destino-list/destino-list.component';
import { DestinoFormComponent } from './components/destino-form/destino-form.component';

const routes: Routes = [
  { path: '', redirectTo: '/destinos', pathMatch: 'full' },  
  { path: 'destinos', component: DestinoListComponent },     
  { path: 'agregar', component: DestinoFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }