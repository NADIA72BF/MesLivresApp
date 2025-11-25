import { Injectable } from '@angular/core';
import { Book } from '../model/book.model';
import { Type } from '../model/type.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { AuthService } from './auth.service';
import { typeWrapped } from '../model/typeWrapped.model';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class BookService {
  apiURL: string = 'http://localhost:8081/livres/api';
  apiURLT: string = 'http://localhost:8081/livres/t';

  books!: Book[];//tableau de livre
  //types : Type[] ;

  constructor(private http: HttpClient,
    private authService: AuthService
  ) { }

  listBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiURL + "/all");
  }
  addBook(b: Book): Observable<Book> {
    return this.http.post<Book>(this.apiURL + "/addbook", b);
  }
  DeleteBook(id: number) {
    const url = `${this.apiURL}/delbook/${id}`;
    return this.http.delete(url);
  }
  consulterBook(id: number): Observable<Book> {
    const url = `${this.apiURL}/getbyid/${id}`;
    return this.http.get<Book>(url);
  }
  updateBook(b: Book): Observable<Book> {
    return this.http.put<Book>(this.apiURL + "/updatebook", b);
  }


  listeTypes(): Observable<typeWrapped> {
    return this.http.get<typeWrapped>(this.apiURLT);
  }
  rechercherParType(idt: number): Observable<Book[]> {
    const url = `${this.apiURL}/bookType/${idt}`;
    return this.http.get<Book[]>(url);
  }
  rechercherParNom(nom: string): Observable<Book[]> {
    const url = `${this.apiURL}/prodsByName/${nom}`;
    return this.http.get<Book[]>(url);
  }
  AddType(t: Type): Observable<Type> {
    return this.http.post<Type>(this.apiURLT, t, httpOptions);
  }



}

