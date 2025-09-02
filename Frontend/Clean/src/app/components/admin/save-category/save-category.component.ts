import { Component } from '@angular/core';
import { Category } from '../../../models/category.model';
import { CategoryService } from '../../../services/category.service';
import { FormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
@Component({
  selector: 'app-save-category',
  standalone: true,
  imports: [FormsModule, MatProgressSpinnerModule],
  templateUrl: './save-category.component.html',
  styleUrl: './save-category.component.css'
})
export class SaveCategoryComponent {
  constructor(private categoryService : CategoryService){}

  newCategory : Category = {
    name:'',
    description:''
  }
  isLoading = false;

  saveCategory() {
    this.isLoading=true;
    this.categoryService.saveCategory(this.newCategory).subscribe({
      next: response => console.log(response),
      error: error => console.log(error),
      complete: () => this.isLoading=false
    })
  }

}
