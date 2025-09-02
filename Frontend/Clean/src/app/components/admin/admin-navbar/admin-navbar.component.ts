import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { LoginService } from '../../../services/login.service';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-admin-navbar',
  standalone: true,
  imports: [MatMenuModule, MatIconModule, MatSidenavModule, MatListModule, RouterModule ],
  providers:[{provide:LoginService, useClass:LoginService}],
  templateUrl: './admin-navbar.component.html',
  styleUrl: './admin-navbar.component.css'
})
export class AdminNavbarComponent {
  constructor(private loginService : LoginService, private router : Router ){}

  onLogOut(){

    if(!this.loginService.isLoggedIn()) this.router.navigate(['/login'])
      else{
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      }
  }

}
