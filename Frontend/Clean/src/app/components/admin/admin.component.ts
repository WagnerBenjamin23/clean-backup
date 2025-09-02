import { Component } from '@angular/core';
import { AdminNavbarComponent } from './admin-navbar/admin-navbar.component';
import { MatMenuModule } from '@angular/material/menu';
import { ProductListComponent } from './product-list/product-list.component';
import { RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [AdminNavbarComponent, MatMenuModule, ProductListComponent, RouterOutlet],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {

}
