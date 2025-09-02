import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-info-item',
  standalone: true,
  imports: [],
  templateUrl: './info-item.component.html',
  styleUrl: './info-item.component.css'
})
export class InfoItemComponent {
  @Input() logoSrc: string = '';
  @Input() logoAlt: string = '';
  @Input() text: string | string[] = '';
 
  protected Array = Array;
}
