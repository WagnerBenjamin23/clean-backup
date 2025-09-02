import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/produc';
import { LoginService } from './login.service';
import { Router } from '@angular/router';
import { FILTER } from '../models/filterProducts';


@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private httpClient : HttpClient, private loginService : LoginService, private router : Router) { }

  private API_URL = "http://127.0.0.1:8080/api/product";



  getToken(){
    const token =  localStorage.getItem('token');
    return token;
  }

  getAllProducts(): Observable<HttpResponse<any>> {
    
   
    
    return this.httpClient.get<any>(this.API_URL, { observe: 'response'});
  }

  saveProduct(product:any) : Observable<HttpResponse<any>>{
    
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.getToken()}`
    });

    return this.httpClient.post<any>(this.API_URL + '/', product,  {headers:headers} )
  }

  deleteProduct(id:number):Observable<HttpResponse<any>>{
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.getToken()}`
    });
    return this.httpClient.delete<any>(`${this.API_URL}/${id}`, {observe:'response', headers:headers})
  }

  filterProducts(filter:FILTER): Observable<HttpResponse<any>>{

    return this.httpClient.post<any>(`${this.API_URL}/filter`, filter, {observe:'response'})
  }
}
