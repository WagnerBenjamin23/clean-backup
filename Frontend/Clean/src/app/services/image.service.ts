import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  private API_URL = 'http://127.0.0.1:8080/api/image' 

  constructor(private http: HttpClient) { }

  getToken(){
    const token =  localStorage.getItem('token');
    return token;
  }
  uploadImage(file: File): Observable<string> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    });
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(this.API_URL + '/upload', formData, { responseType: 'text', headers:headers });
  }
}
