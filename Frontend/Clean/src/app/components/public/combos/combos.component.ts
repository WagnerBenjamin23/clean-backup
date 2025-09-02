import { Component, Input } from '@angular/core';
import { Product } from '../../../models/produc';

@Component({
  selector: 'app-combos',
  standalone: true,
  imports: [],
  templateUrl: './combos.component.html',
  styleUrl: './combos.component.css'
})
export class CombosComponent {

  @Input() items: Product[] = [];
  currentIndex = 0;
  itemsPerPage = 3;

  ngOnInit() {
    this.updateItemsPerPage();
    console.log(this.items);
    window.addEventListener('resize', () => this.updateItemsPerPage());
  }

  updateItemsPerPage() {
    if (window.innerWidth < 768) {
      this.itemsPerPage = 1;
    }  else {
      this.itemsPerPage = 2;
    }
    this.currentIndex = 0;
  }

  next() {
    this.currentIndex = (this.currentIndex + this.itemsPerPage) % this.items.length;
  }

  prev() {
    this.currentIndex = (this.currentIndex - this.itemsPerPage + this.items.length) % this.items.length;
  }

  getVisibleItems()  {
    return this.items.slice(this.currentIndex, this.currentIndex + this.itemsPerPage);
  }
}
