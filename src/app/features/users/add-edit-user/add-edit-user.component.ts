import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import {
  addUser,
  fetchUser,
  loadUsers,
  updateUserInit,
} from '../store/users/user.action';
import { selectAllUsers, selectUserbyId } from '../store/users/user.selector';

@Component({
  selector: 'app-add-edit-user',
  templateUrl: './add-edit-user.component.html',
  styleUrls: ['./add-edit-user.component.scss'],
})
export class AddEditUserComponent implements OnInit {
  userForm!: FormGroup;
  userId: string | null = null;
  screenType: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private store: Store,
  ) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      username: [],
    });

    this.userId = this.route.snapshot.paramMap.get('id');
    this.screenType = this.route.snapshot.data['screenType'];

    if (this.userId) {
      this.store.dispatch(fetchUser({ id: this.userId }));

      this.store.select(selectUserbyId).subscribe((res) => {
        if (res) {
          this.userForm.controls['username'].patchValue(res.username);
        }
      });
    }
  }

  onSubmit() {
    if (this.userForm.invalid) return;

    const formValues = this.userForm.getRawValue();

    if (this.userId) {
      this.store.dispatch(
        updateUserInit({ id: this.userId, payload: Object.assign(formValues, {id: this.userId}) }),
      );
    } else {
      this.store.dispatch(addUser({ user: formValues }));
    }
  }
}
