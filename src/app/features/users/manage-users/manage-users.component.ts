import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { deleteUserInint, loadUsers } from '../store/users/user.action';
import {
  selectAllUsers,
  selectManagerUsersLoading,
} from '../store/users/user.selector';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manage-users',
  templateUrl: './manage-users.component.html',
  styleUrls: ['./manage-users.component.scss'],
})
export class ManageUsersComponent implements OnInit {
  users$ = this.store$.select(selectAllUsers);
  loading$ = this.store$.select(selectManagerUsersLoading);

  constructor(
    private store$: Store,
    private router: Router,
  ) {
    console.log('iniy');
    
    store$.dispatch(loadUsers());
  }

  ngOnInit(): void {
    this.users$.subscribe((res) => console.log({ res }));
  }

  trackByUserId(i: number, user: any) {
    return user.id;
  }

  onEdit(id: number) {
    this.router.navigate(['users', 'edit', id]);
  }

  addUser() {
    this.router.navigateByUrl('users/add');
  }

  onDelete(id: string) {
    this.store$.dispatch(deleteUserInint({ id }));
  }
}
