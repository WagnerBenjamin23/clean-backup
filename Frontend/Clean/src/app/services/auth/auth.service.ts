import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AnyARecord } from 'node:dns';
import { Observable } from 'rxjs';
import * as jwt from 'jwt-decode';
import { Token } from '@angular/compiler';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http: HttpClient) { }

  getToken(username: string, password: string): Observable<any> {
    const url = 'http://127.0.0.1:8080/login';
    const datos = {
      username: username,
      password: password
    };
    return this.http.post(url, datos, {observe:'response'});
  }


}