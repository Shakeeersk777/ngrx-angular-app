import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ManageUsersComponent } from './manage-users/manage-users.component';
import { AddEditUserComponent } from './add-edit-user/add-edit-user.component';

const routes: Routes = [
  {
    path: '',
    component: ManageUsersComponent,
  },
  {
    path: 'add',
    component: AddEditUserComponent,
    data: { screenType: 'Add' },
  },
  {
    path: 'edit/:id',
    component: AddEditUserComponent,
    data: { screenType: 'Edit' },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UsersRoutingModule {}
