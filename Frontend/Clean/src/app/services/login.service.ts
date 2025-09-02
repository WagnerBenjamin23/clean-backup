import { Injectable } from '@angular/core';
import * as jwt from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor() { }

  isTokenExpired(token: string): boolean {
    try {
      const decoded = jwt.jwtDecode(token);
      if (typeof decoded.exp !== 'undefined') {
       
        if (typeof decoded.exp === 'number') {
          if(decoded.exp < Date.now()) return false;
          else{
            console.log('ACA')
            localStorage.removeItem('token');
            return true;
          }
        } else {
          localStorage.removeItem('token');
          return true;
        }
      } else {
        localStorage.removeItem('token');
        return true; 
      }
    } catch (error) {
      localStorage.removeItem('token');
      return true; 
    }
  }

  isLoggedIn() : boolean{
  
    if (typeof localStorage !== 'undefined') {
    const token = localStorage.getItem('token') || '';
    return (token.length > 0 && !this.isTokenExpired(token)) 

    }return false;
  }

}
