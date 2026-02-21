import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManageUsersComponent } from './manage-users/manage-users.component';
import { HttpClientModule } from '@angular/common/http';
import { UsersRoutingModule } from './user-routing.module';
import { userReducer } from './store/users/user.reducer';
import { EffectsModule } from '@ngrx/effects';
import { UserEffects } from './store/users/user.effect';
import { StoreModule } from '@ngrx/store';
import { AddEditUserComponent } from './add-edit-user/add-edit-user.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [ManageUsersComponent, AddEditUserComponent],
  imports: [
    ReactiveFormsModule,
    FormsModule,
    CommonModule,
    HttpClientModule,
    UsersRoutingModule,
    StoreModule.forFeature('users', userReducer),
    EffectsModule.forFeature([UserEffects]),
  ],
  providers: [],
})
export class UsersModule {}
