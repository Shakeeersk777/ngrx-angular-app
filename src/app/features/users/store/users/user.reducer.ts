import { createReducer, on } from '@ngrx/store';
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

export interface IUsersState {
  data: any[];
  error: string;
  selectedUser: any;
  loading: boolean;
}

const intialState: IUsersState = {
  loading: true,
  selectedUser: null,
  data: [],
  error: '',
};

export const userReducer = createReducer(
  intialState,

  //fetch by id
  on(fetchUser, (state) => ({ ...state, loading: true })),
  on(fetchUserSuceess, (state, { user }) => ({
    ...state,
    loading: false,
    selectedUser: user,
  })),
  on(fetchUserFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  //all users
  on(loadUsers, (state) => ({ ...state, loading: true })),
  on(loadUsersSuceess, (state, { users }) => ({
    ...state,
    loading: false,
    data: users,
  })),
  on(loadUsersFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  //add
  on(addUser, (state) => ({ ...state, loading: true })),
  on(addUserSuccess, (state, { user }) => ({
    ...state,
    loading: false,
    data: user,
  })),
  on(addUserFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  //update
  on(updateUserInit, (state) => ({ ...state, loading: true })),
  on(updateUserSuccess, (state, action) => ({
    ...state,
    loading: false,
    data: action.user,
  })),
  on(updateUserFailure, (state, action) => ({
    ...state,
    loading: false,
    error: action.error,
  })),

  //delete
  on(deleteUserInint, (state) => ({ ...state, loading: true })),
  on(deleteUserSuccess, (state, action) => ({
    ...state,
    loading: false,
    selectedUser: null,
    data: state.data.filter(res=> res.id != action.user),
  })),
  on(deleteUserFailure, (state, action) => ({
    ...state,
    loading: false,
    error: action.error,
  })),
);
