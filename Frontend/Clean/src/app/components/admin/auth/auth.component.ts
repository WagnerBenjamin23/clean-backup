import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { HttpClientModule, HttpResponse } from '@angular/common/http';
import { FormsModule, NgModel } from '@angular/forms';
import { Observable, Observer } from 'rxjs';
import { Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatError } from '@angular/material/input';




@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [ HttpClientModule, FormsModule, MatInputModule, MatButtonModule, 
    MatIconModule, MatError],
  providers:[{provide:AuthService, useClass:AuthService}],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {
  credentials = {
    username: '',
    password: ''
  };
  showError : boolean = false;
  errorMessage : string = '';

  constructor(private authService: AuthService, private router : Router) {}


  login(): void {

    const observer: Observer<HttpResponse<any>> = {
      next: (respuesta) => {
        
        const parts = respuesta.headers.get('Authorization')?.split(' ')
        
        if(parts){
          this.showError = false;
          localStorage.setItem('token',parts[1]);
          this.router.navigate(['/admin'])
        }
        else throw new Error("Formato de respuesta invalido");
      },
      error: (error) => {
        this.showError = true;
        this.errorMessage = 'Credenciales invalidas';
      },
      complete: () => {
        // Maneja la finalización si es necesario
      }
    };
    this.authService.getToken(this.credentials.username, this.credentials.password).subscribe(observer);

  }
}
