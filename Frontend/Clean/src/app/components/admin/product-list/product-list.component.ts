import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../models/produc';
import { HttpResponse } from '@angular/common/http';
import {MatCardModule} from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../../../services/login.service';
import { Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ImageService } from '../../../services/image.service';
import { response } from 'express';
import { MatSnackBar } from '@angular/material/snack-bar';



@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [MatCardModule, MatIcon, FormsModule, MatProgressSpinnerModule, MatFormFieldModule],
  providers: [{provide:ProductService, useClass:ProductService}, {provide:ImageService, useClass:ImageService}],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {

  isLoading = false;
  selectedFile: File | null = null;
  imageUrl = '';

  products : Product[] = [];
  newProduct : Product ={
    name:'',
    description:'',
    categoryId:0,
    price: 0,
    stock: 0,
    imageUrl:""
  }
  editingProduct : Product =  {
    name:'',
    description:'',
    price:0,
    stock:0,
    categoryId:0,
    imageUrl:""
  }
  categories: any[] = JSON.parse(localStorage.getItem('categories') || '[]');
  selectedCategory = '';
  editingCategory: any;
  

  constructor(private productService : ProductService, private loginService : LoginService, 
    private router : Router, private imageService: ImageService){
    
  }
  ngOnInit(): void {
    if(this.loginService.isLoggedIn())this.getAllProducts();
    else this.router.navigate(['/login'])
  }
  ngAfterViewInit(): void {
    if (!this.loginService.isLoggedIn()) this.router.navigate(['/login']);
  }

  getAllProducts(): void {
    this.isLoading = true;
    this.productService.getAllProducts().subscribe({
      next: (response: HttpResponse<any>) => {
        console.log('Respuesta de la API:', response.body);
        this.products = response.body || [];
        console.log(this.products)

      },
      error: (error) => {
        this.isLoading=false;
        console.error('Error al obtener productos:', error);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }


  onFileSelected(event: any) {
    event.preventDefault();
    this.selectedFile = event.target.files[0];
  }

  onUpload() {
    
    if (this.selectedFile) {
      this.imageService.uploadImage(this.selectedFile).subscribe({
        next: (response) => this.imageUrl = response,
        error: (error) => console.error('Error al subir:', error)
      }
      );
    }
  }

  saveProduct() {
    if (this.newProduct) {
        console.log(this.newProduct);
        this.isLoading = true;

        // Asigna el ID de la categoría
        this.newProduct.categoryId = parseInt(this.selectedCategory);

        // Primero, sube la imagen
        if (this.selectedFile) {
            this.imageService.uploadImage(this.selectedFile).subscribe({
                next: (response) => {
                    this.imageUrl = response; // Guarda la URL de la imagen

                    // Ahora guarda el producto con la URL de la imagen
                    this.productService.saveProduct({
                        name: this.newProduct.name,
                        description: this.newProduct.description,
                        price: this.newProduct.price,
                        stock: this.newProduct.stock,
                        categoryId: this.newProduct.categoryId,
                        imageUrl: this.imageUrl
                    }).subscribe({
                        next: (response) => {
                            this.getAllProducts(); // Obtén la lista actualizada de productos
                            console.log(response);
                        },
                        error: (error) => {
                            console.log(error);
                        },
                        complete: () => this.isLoading = false
                    });
                },
                error: (error) => {
                    console.error('Error al subir:', error);
                    this.isLoading = false; // Asegúrate de manejar el estado de carga
                }
            });
        }
      }}

    deleteProduct(id:number|undefined){
    const confirmation = window.confirm('¿Estás seguro de que deseas eliminar este producto?');
    if(id && confirmation){
      this.productService.deleteProduct(id).subscribe(
        {
        next: (response) => {
          console.log(response);
          this.getAllProducts();
        },
        error: (error) => console.log(error),
        complete: () => this.isLoading = false
        }  
      )
    }}

    enableEdition(product :Product){
      product.editing=true;
    }
    disableEdition(product: Product) {
      product.editing=false;
    }
    updateProduct(product:Product){
      product.editing=false;
      console.log(product);
    }
}
