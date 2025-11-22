import { Routes } from '@angular/router';
import { OpcaoComponent } from './features/ia/pages/opcao/opcao.component';

export const routes: Routes = [
  { path: 'opcao', component: OpcaoComponent },
  { path: '', redirectTo: 'opcao', pathMatch: 'full' }
];
