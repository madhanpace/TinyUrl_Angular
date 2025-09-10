import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UrlFormComponent } from './url-form/url-form.component';
import { UrlListComponent } from './url-list/url-list.component';

const routes: Routes = [
  { path: '', component: UrlFormComponent },       // default route: Create URL
  { path: 'urls', component: UrlListComponent },  // View URLs
  { path: '**', redirectTo: '' }                  // fallback to default route
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
