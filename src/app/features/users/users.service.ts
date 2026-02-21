import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  constructor(private _httpClient: HttpClient) {}

  getUser(id: string) {
    return this._httpClient.get(`https://fakestoreapi.com/users/${id}`);
  }

  getUsers() {
    return this._httpClient.get('https://fakestoreapi.com/users');
  }

  addUser(user: any) {
    return this._httpClient.post('https://fakestoreapi.com/users', user, {});
  }

  updateUser(id: string, user: any) {
    return this._httpClient.put(
      `https://fakestoreapi.com/users/${id}`,
      user,
    );
  }

  deleteUser(id: string) {
    return this._httpClient.delete(`https://fakestoreapi.com/users/${id}`);
  }
}
