import { Actions, createEffect, ofType } from '@ngrx/effects';
import {
  addUser,
  addUserFailure,
  addUserSuccess,
  deleteUserFailure,
  deleteUserInint,
  deleteUserSuccess,
  fetchUser,
  fetchUserFailure,
  fetchUserSuceess,
  loadUsers,
  loadUsersFailure,
  loadUsersSuceess,
  updateUserFailure,
  updateUserInit,
  updateUserSuccess,
} from './user.action';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { UsersService } from '../../users.service';
import { of } from 'rxjs';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable()
export class UserEffects {
  constructor(
    private action$: Actions,
    private _userService: UsersService,
    private _router: Router,
  ) {}

  loadUsers$ = createEffect(() =>
    this.action$.pipe(
      ofType(loadUsers),
      switchMap(() =>
        this._userService.getUsers().pipe(
          map((users) => loadUsersSuceess({ users })),
          catchError((error) => of(loadUsersFailure({ error: error.message }))),
        ),
      ),
    ),
  );

  fetchUser$ = createEffect(() =>
    this.action$.pipe(
      ofType(fetchUser),
      switchMap((action) =>
        this._userService.getUser(action.id).pipe(
          map((res) => fetchUserSuceess({ user: res })),
          catchError((error) => of(fetchUserFailure({ error }))),
        ),
      ),
    ),
  );

  addUser$ = createEffect(() =>
    this.action$.pipe(
      ofType(addUser),
      switchMap((action) =>
        this._userService.addUser(action.user).pipe(
          map((user) => addUserSuccess({ user })),
          catchError((err) => of(addUserFailure({ error: err }))),
        ),
      ),
    ),
  );

  updateUser$ = createEffect(() =>
    this.action$.pipe(
      ofType(updateUserInit),
      switchMap((action) =>
        this._userService.updateUser(action.id, action.payload).pipe(
          map((user) => updateUserSuccess({ user })),
          catchError((error) => of(updateUserFailure({ error }))),
        ),
      ),
    ),
  );

  deleteUser$ = createEffect(() =>
    this.action$.pipe(
      ofType(deleteUserInint),
      switchMap((action) =>
        this._userService.deleteUser(action.id).pipe(
          map((res) => deleteUserSuccess({ user: action.id })),
          catchError((error) => of(deleteUserFailure({ error }))),
        ),
      ),
    ),
  );

  navigateAfterActionSucceeded$ = createEffect(
    () =>
      this.action$.pipe(
        ofType(addUserSuccess, updateUserSuccess),
        tap(() => this._router.navigateByUrl('/users')),
      ),
    { dispatch: false },
  );
}
