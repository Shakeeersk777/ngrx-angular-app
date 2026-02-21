import { createFeatureSelector, createSelector } from '@ngrx/store';
import { IUsersState } from './user.reducer';

const selectedUserState = createFeatureSelector<IUsersState>('users');

export const selectAllUsers = createSelector(
  selectedUserState,
  (state) => state.data,
);

export const selectManagerUsersLoading = createSelector(
  selectedUserState,
  (state) => state.loading,
);

export const selectUserbyId = createSelector(
  selectedUserState,
  (state) => state.selectedUser,
);
