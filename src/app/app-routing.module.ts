import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AredoDetailComponent } from './components/aredo-detail/aredo-detail.component';
import { ProjectDetailComponent } from './components/project-detail/project-detail.component';

const routes: Routes = [
  { path: 'projects/aredo-hr', component: AredoDetailComponent },
  { path: 'projects/:slug', component: ProjectDetailComponent },
  { path: '', pathMatch: 'full', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: false, scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
