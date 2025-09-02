import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FILTER } from '../../../models/filterProducts';
import { HttpResponse } from '@angular/common/http';
import { Observer } from 'rxjs';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../models/produc';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [],
  providers:[{provide:ProductService, useClass:ProductService}],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.css'
})
export class FilterComponent {
  @Input() products: Product[] = [];

  errorMessage = '';
  filterForm : FormGroup;
  filteredProducts : Product[] = [];
  constructor(formBuilder : FormBuilder,private productService : ProductService){
    this.filterForm = formBuilder.group({
      search:[''],
      category:['']
    })
  }

    applyFilters() {
      const filters : FILTER = {
        'search':this.filterForm.get('search')?.value,
        'category':this.filterForm.get('category')?.value
      }
  
      const observer : Observer<HttpResponse<any>> = {
        next: (respuesta) => {
          
        },
        error: (error) => {
          if(error['status']===404) this.errorMessage = "No se encontraron resultados."
          else this.errorMessage = "Ocurrio un error"
        },
        complete: () => {
          // Maneja la finalización si es necesario
        }
      };
      this.productService.filterProducts(filters).subscribe(observer);
      }
  
}
