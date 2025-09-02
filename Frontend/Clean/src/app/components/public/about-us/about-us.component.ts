import { Component } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { FooterComponent } from '../footer/footer.component';
import { InfoCard } from '../../../models/infoCard';
import { InfoItemComponent } from './info-item/info-item.component';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [NavBarComponent, FooterComponent, InfoItemComponent],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css'
})
export class AboutUsComponent {
  infoItems:  InfoCard[] = [
    {
      img:"/assets/images/envios.svg", 
      imgAlt:"logo envios",
      text : "Envios sin cargo dentro de Bahia Blanca."
    },
    {
      img:"/assets/images/metodos-pago.svg", 
      imgAlt:"logo envios",
      text : ["Transferencia", "Efectivo"]
    },
    {
      img:"/assets/images/carrito.svg", 
      imgAlt:"logo carrito compras",
      text : "Venta mayorista y minorista de productos de limpieza."
    }
  ]
}
