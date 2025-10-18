import { Component, OnInit } from '@angular/core';
import { Book } from '../model/book.model';
import { CommonModule, DatePipe } from '@angular/common';
import { BookService } from '../services/book.service';
import { RouterLink } from '@angular/router';
import { Type } from '../model/type.model';
import { AuthService } from '../services/auth.service';


@Component({
  selector: 'app-books',
  templateUrl: './books.component.html',
  imports: [DatePipe, RouterLink, CommonModule],
  standalone: true,
})
export class BooksComponent implements OnInit {
  books!: Book[];//tableau de livre



  constructor(private bookService: BookService,
    public authService: AuthService
  ) {
    //this.books=[];
  }
  ngOnInit(): void {
    this.chargerLivres();
  }
  chargerLivres() {
    this.bookService.listBooks().subscribe(b => {
      console.log(b);
      this.books = b;
    });
  }
  DeleteBook(b: Book) {
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.bookService.DeleteBook(b.idBook).subscribe(() => {
        console.log("produit supprimé");
        this.chargerLivres();
      });
  }
}

