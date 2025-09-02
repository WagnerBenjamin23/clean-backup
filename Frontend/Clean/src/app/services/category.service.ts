import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  
  constructor(private http : HttpClient){}

  private API_URL = "http://127.0.0.1:8080/api/category"
  
  getToken(){
    const token =  localStorage.getItem('token');
    return token;
  }

  getAllCategories() : Observable<HttpResponse<any>>{

    return this.http.get<any>(this.API_URL, {observe:"response"})
  }  

  saveCategory(category:any) : Observable<HttpResponse<any>>{
    
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.getToken()}`
    });

    return this.http.post<any>(this.API_URL + '/', category,  {headers:headers} )
  }

  deleteCategory(id:number):Observable<HttpResponse<any>>{
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.getToken()}`
    });
    return this.http.delete<any>(`${this.API_URL}/${id}`, {observe:'response', headers:headers})
  }

}

