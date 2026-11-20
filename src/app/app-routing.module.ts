import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AredoDetailComponent } from './components/aredo-detail/aredo-detail.component';

const routes: Routes = [
  { path: 'projects/aredo-hr', component: AredoDetailComponent },
  { path: '', pathMatch: 'full', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: false, scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
