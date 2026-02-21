import { Component, OnInit } from '@angular/core';
import { BehaviorSubject, combineLatest, map } from 'rxjs';

@Component({
  selector: 'app-combilelatest-subject-form',
  templateUrl: './combilelatest-subject-form.component.html',
  styleUrls: ['./combilelatest-subject-form.component.scss'],
})
export class CombilelatestSubjectFormComponent implements OnInit {
  email$ = new BehaviorSubject<string>('');
  password$ = new BehaviorSubject<string>('');
  confirmPassword$ = new BehaviorSubject<string>('');

  ngOnInit(): void {
    this.email$.next('shakeer@gmail.com');
    this.password$.next('12345');
    this.confirmPassword$.next('12345');

    // combineLatest will accept both array and obj as args but obj is perferred

    // combineLatest([
    //   this.email$,
    //   this.password$,
    //   this.confirmPassword$,
    // ])
    //   .pipe(
    //     map(([email, password, cpassword]) => {
    //       const emailValid = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);
    //       const passwordValid = password.length >= 5;
    //       const cPasswordValid = password === cpassword;

    //       return emailValid && passwordValid && cPasswordValid;
    //     }),
    //   )
    //   .subscribe((res) => console.log({ valid: res }));

    combineLatest({
      email: this.email$,
      password: this.password$,
      cPassword: this.confirmPassword$,
    })
      .pipe(
        map(({ email, password, cPassword }) => {
          const emailValid = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);
          const passwordValid = password.length >= 5;
          const cPasswordValid = password === cPassword;

          return emailValid && passwordValid && cPasswordValid;
        }),
      )
      .subscribe((res) => console.log({ valid: res }));
  }
}
