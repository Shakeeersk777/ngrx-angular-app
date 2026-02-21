import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { catchError, forkJoin, of, retry } from 'rxjs';

@Component({
  selector: 'app-forkjoin-with-api',
  templateUrl: './forkjoin-with-api.component.html',
  styleUrls: ['./forkjoin-with-api.component.scss'],
})
export class ForkjoinWithApiComponent implements OnInit {
  constructor(private http: HttpClient) {}

  getUser() {
    return this.http.get('https://dummyjs.com/products/1');
  }

  getOrders() {
    return this.http.get('https://dummyjson.com/products/1');
  }

  getPermissions() {
    return this.http.get('https://dummyjson.com/products/1');
  }

  ngOnInit(): void {
    // forkjon will accept both array and obj as args but obj is perferred
    //if any one api fails it will fail for for each arg we need add error handling with catch error so we get res

    // forkJoin([
    //   this.getUser(),
    //   this.getOrders(),
    //   this.getPermissions(),
    // ]).subscribe(([users, orders, permissions]) =>
    //   console.log({ users, orders, permissions }),
    // );

    forkJoin({
      users: this.getUser().pipe(retry(2) ,catchError((err) => of([]))),
      orders: this.getOrders().pipe(catchError((err) => of([]))),
      permissions: this.getPermissions().pipe(catchError((err) => of([]))),
    }).subscribe(({ users, orders, permissions }) =>
      console.log({ users, orders, permissions }),
    );
  }
}
