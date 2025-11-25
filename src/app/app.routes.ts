import { Routes } from '@angular/router';
import { BooksComponent } from './books/books.component';
import { AddBookComponent } from './add-book/add-book.component';
import { UpdateBookComponent } from './update-book/update-book.component';
import { RechercheParTypeComponent } from './recherche-par-type/recherche-par-type.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { ListeTypesComponent } from './liste-types/liste-types.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { bookGuard } from './book.guard';
import { RegisterComponent } from './register/register.component';
import { VerifEmailComponent } from './verif-email/verif-email.component';

export const routes: Routes = [
    {path: "books", component : BooksComponent},
    {path: "add-book", component : AddBookComponent,canActivate:[bookGuard]},
    {path: "updateBook/:id", component: UpdateBookComponent},
    {path: "rechercheParType", component : RechercheParTypeComponent},
    {path: "rechercheParNom", component : RechercheParNomComponent},
    {path: "listeTypes", component : ListeTypesComponent},
    {path: 'login', component: LoginComponent},
    {path: 'app-forbidden', component: ForbiddenComponent},
    {path:'register',component:RegisterComponent},
    { path: 'verifEmail', component: VerifEmailComponent },
    {path: "", redirectTo: "books", pathMatch: "full"}

];
