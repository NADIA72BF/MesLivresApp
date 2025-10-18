import { Component, OnInit } from '@angular/core';
import { Book } from '../model/book.model';
import { CommonModule, DatePipe } from '@angular/common';
import { Type } from '../model/type.model';
import { FormsModule } from '@angular/forms';
import { BookService } from '../services/book.service';

@Component({
  selector: 'app-recherche-par-type',
  standalone: true,
  imports: [DatePipe, FormsModule,CommonModule],
  templateUrl: './recherche-par-type.component.html',
  styles: ``
})
export class RechercheParTypeComponent implements OnInit {
  books!: Book[];
  idT!: number;
  types!: Type[];

  constructor(private bookService : BookService) { }
  ngOnInit(): void {
    this.bookService.listeTypes().subscribe(ts => {
        this.types = ts._embedded.types;
        console.log(ts);

      });
  }
  onChange() {
    this.bookService.rechercherParType(this.idT).subscribe(bks => {
      this.books = bks;
    });
  }

}


