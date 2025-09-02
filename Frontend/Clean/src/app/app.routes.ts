import { Routes } from '@angular/router';
import { AdminComponent } from './components/admin/admin.component';
import { AuthComponent } from './components/admin/auth/auth.component';
import { authGuard } from './guards/auth.guard';
import { HomeComponentAdmin } from './components/admin/home/home.component';
import { ProductListComponent } from './components/admin/product-list/product-list.component';
import { CategoryListComponent } from './components/admin/category-list/category-list.component';
import { HomeComponent } from './components/public/home/home.component';
import { AboutUsComponent } from './components/public/about-us/about-us.component';
export const routes: Routes = [
    {path:'login', component:AuthComponent},
    {path:'', component:HomeComponent},
    {path:'sobrenosotros', component:AboutUsComponent},
    {path:'admin', component:AdminComponent, canActivate:[authGuard],
    children: [
        { path: 'inicio', component: HomeComponentAdmin },
        { path: 'categorias', component: CategoryListComponent },
        { path: 'productos', component: ProductListComponent },
        { path: '', redirectTo: 'inicio', pathMatch: 'full' } // Redirigir a la página de inicio por defecto
      ]
    }
];
