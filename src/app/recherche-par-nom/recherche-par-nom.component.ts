import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Book } from '../model/book.model';
import { BookService } from '../services/book.service';
import { SearchFilterPipe } from '../search-filter.pipe';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [FormsModule, CommonModule, DatePipe,SearchFilterPipe],
  templateUrl: './recherche-par-nom.component.html',
  styles: ``
})
export class RechercheParNomComponent implements OnInit {
  nomBook!: string;
  books!: Book[];
  allBooks!: Book[];
  searchTerm!: string;
  constructor(private bookService: BookService) {

  }
  ngOnInit(): void {
    this.bookService.listBooks().subscribe(bs => {
      console.log(bs);
      this.books = bs;
    });
  }

  rechercherBook() {
    if (this.nomBook)//if (this .nomProduit != "")
      this.bookService.rechercherParNom(this.nomBook).
        subscribe(bs => {
          console.log(bs);
          this.books = bs;
        });
    else
      this.bookService.listBooks().subscribe(bs => {
        console.log(bs);
        this.books = bs;
      });

  }
  onKeyUp(filterText: string) {
    this.books = this.allBooks.filter(item =>
      item.nomBook.toLowerCase().includes(filterText));
  }

}
