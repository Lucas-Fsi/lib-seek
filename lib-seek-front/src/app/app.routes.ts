import { Routes } from '@angular/router';
import { Emprestimos } from './pages/emprestimos/emprestimos';
import { Multas } from './pages/multas/multas';

export const routes: Routes = [
  {path : '', redirectTo: 'emprestimos', pathMatch: 'full'},
  { path: 'emprestimos', component: Emprestimos },
  { path: 'multas', component: Multas}
];