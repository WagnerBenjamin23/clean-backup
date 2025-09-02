import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../models/produc';
import { HttpResponse } from '@angular/common/http';
import { CombosComponent } from '../combos/combos.component';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FILTER } from '../../../models/filterProducts';
import { Observer } from 'rxjs';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { CategoryService } from '../../../services/category.service';
import { Category } from '../../../models/category.model';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CombosComponent, MatInputModule, MatFormFieldModule, MatSelectModule, ReactiveFormsModule, MatButtonModule, MatIconModule],
  providers: [{provide:ProductService, useClass:ProductService}, {provide:CategoryService, useClass:CategoryService}],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit{

  products : Product[] = [];
  categories : Category[] = [];
  filterForm : FormGroup;
  errorMessage = "";

  constructor(private productService : ProductService, formBuilder:FormBuilder, private categoryService : CategoryService){
    this.filterForm = formBuilder.group({
      search:[''],
      category:[null]
    })

  }
  
  ngOnInit(): void {
    this.getCategories();
    this.getAllProducts();
  }


  getCategories() : void{
    this.categoryService.getAllCategories().subscribe({
      next: response => this.categories = response.body || [],
      error : error => console.log(error)
    })
  }
  getAllProducts(): void {

    this.productService.getAllProducts().subscribe({
      next: (response: HttpResponse<any>) => {
       this.errorMessage='';
        this.products = response.body || [];

      },
      error: (error) => {
      
        console.error('Error al obtener productos:', error);
      },
      complete: () => {
     
      }
    });
  }

  applyFilters() {
    const categoryValue = this.filterForm.get('category')?.value;
    const filters: FILTER = {
        search: this.filterForm.get('search')?.value,
        category: categoryValue !== null ? Number(categoryValue) : null
    };
    console.log(filters.category)
    

    const observer : Observer<HttpResponse<any>> = {
      next: (respuesta) => {
        this.errorMessage='';
        this.products=respuesta.body;
        console.log("PRODUCTOS FILTRADOS", this.products)
      },
      error: (error) => {
        if(error['status']===404) this.errorMessage = "No se encontraron resultados.";
        else this.errorMessage = "Ocurrio un error";
      },
      complete: () => {
        // Maneja la finalización si es necesario
      }
    };
    this.productService.filterProducts(filters).subscribe(observer);
    }



}
