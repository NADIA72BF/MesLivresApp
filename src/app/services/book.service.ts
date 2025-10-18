import { Injectable } from '@angular/core';
import { Book } from '../model/book.model';
import { Type } from '../model/type.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { apiURL } from '../config';
import { environment } from '../environments/environment';
import { typeWrapped } from '../model/typeWrapped.model';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class BookService {


  books!: Book[];//tableau de livre
  //types : Type[] ;

  constructor(private http: HttpClient) { }

  listBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(environment.apiURL);
  }


  addBook(b: Book): Observable<Book> {
    return this.http.post<Book>(environment.apiURL, b, httpOptions);
  }

  DeleteBook(id: number) {
    const url = `${environment.apiURL}/${id}`;
    return this.http.delete(url, httpOptions);
  }
  //ou Bien
  /* this.books.forEach((cur, index) => {
  if(prod.idBook === cur.id!book) {
  this.books.splice(index, 1);
  }
  }); */

  consulterBook(id: number): Observable<Book> {
    const url = `${environment.apiURL}/${id}`;
    return this.http.get<Book>(url);
  }
  updateBook(b: Book): Observable<Book> {
    return this.http.put<Book>(environment.apiURL, b, httpOptions);
  }


  listeTypes(): Observable<typeWrapped> {
    return this.http.get<typeWrapped>(environment.apiURLT);
  }
  rechercherParType(idT: number): Observable<Book[]> {
    const url = `${environment.apiURL}/bookType/${idT}`;
    return this.http.get<Book[]>(url);
  }
  rechercherParNom(nom: string): Observable<Book[]> {
    const url = `${environment.apiURL}/booksByName/${nom}`;
    return this.http.get<Book[]>(url);
  }
  AddType(t: Type): Observable<Type> {
    return this.http.post<Type>(environment.apiURLT, t, httpOptions);
  }



}

