import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../../services/category.service';
import { HttpResponse } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Category } from '../../../models/category.model';
import { LoginService } from '../../../services/login.service';
import { Router } from '@angular/router';
import { SaveCategoryComponent } from '../save-category/save-category.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [MatCardModule, MatIconModule, SaveCategoryComponent, MatProgressSpinnerModule],
  providers: [{provide:CategoryService, useClass:CategoryService, }],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css'
})
export class CategoryListComponent implements OnInit{
  categories : Category[] = [];
  showError = false;
  isLoading = false;

  constructor(private categoryService : CategoryService, private loginService : LoginService, private router : Router){}
  ngOnInit(): void {
    if(this.loginService.isLoggedIn())this.getCategories();
    else this.router.navigate(['/login']);
  }
  getCategories(){
    this.isLoading = true;
    this.categoryService.getAllCategories().subscribe({
      next:(response : HttpResponse<any>) => {
          this.categories = response.body;
          localStorage.setItem('categories', JSON.stringify(this.categories));
      },
      error: (error) => {
        this.isLoading = false;
        console.log<(error)
        this.showError = true;
      },
      complete: () => this.isLoading = false
    })
  }

  deleteCategory(id:number|undefined){
    const confirmation = window.confirm('¿Estás seguro de que deseas eliminar este producto?');
    if(id && confirmation){
      this.categoryService.deleteCategory(id).subscribe(
        {
        next: (response) => {
          console.log(response);
          this.getCategories();
        },
        error: (error) => console.log(error)
        }  
      )
    }}

}
