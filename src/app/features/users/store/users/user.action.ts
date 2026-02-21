import { createAction, props } from '@ngrx/store';

//USER BY ID
export const fetchUser = createAction(
  '[Users] fetch by id init',
  props<{ id: string }>(),
);
export const fetchUserSuceess = createAction(
  '[Users] fetch by id success',
  props<{ user: any }>(),
);
export const fetchUserFailure = createAction(
  '[Users] fetch by id failure',
  props<{ error: string }>(),
);

//ALL USERS
export const loadUsers = createAction('[Users] load');
export const loadUsersSuceess = createAction(
  '[Users] load success',
  props<{ users: any }>(),
);
export const loadUsersFailure = createAction(
  '[Users] load failure',
  props<{ error: string }>(),
);

//ADD USER
export const addUser = createAction(
  '[Users] add user init',
  props<{ user: any }>(),
);
export const addUserSuccess = createAction(
  '[Users] add user success',
  props<{ user: any }>(),
);
export const addUserFailure = createAction(
  '[Users] add user failure',
  props<{ error: string }>(),
);

//UPDATE USER
export const updateUserInit = createAction(
  '[Users] update user init',
  props<{ id: string; payload: any }>(),
);
export const updateUserSuccess = createAction(
  '[Users] update user success',
  props<{ user: any }>(),
);
export const updateUserFailure = createAction(
  '[Users] update user failure',
  props<{ error: string }>(),
);

//DELETE USER
export const deleteUserInint = createAction(
  '[Users] delete user init',
  props<{ id: string }>(),
);
export const deleteUserSuccess = createAction(
  '[Users] delete user success',
  props<{ user: any }>(),
);
export const deleteUserFailure = createAction(
  '[Users] delete user failure',
  props<{ error: string }>(),
);
