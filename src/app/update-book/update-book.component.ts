import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../services/book.service';
import { Book } from '../model/book.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Type } from '../model/type.model';

@Component({
  selector: 'app-update-book',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-book.component.html',
  styles: ``
})
export class UpdateBookComponent implements OnInit {
  currentBook = new Book();
  types!: Type[];
  updatedTypeId!: number;

  constructor(private activatedRoute: ActivatedRoute,
    private router: Router,
    private bookService: BookService) { }

  ngOnInit(): void {
    this.bookService.listeTypes().
      subscribe(t => {
        this.types = t._embedded.types;
        console.log(t);
      });
    this.bookService.consulterBook(this.activatedRoute.snapshot.params['id']).
      subscribe(b => {
        this.currentBook = b;
        this.updatedTypeId = this.currentBook.type.idT!;

      });

  }
  UpdateBook() {
    this.currentBook.type = this.types.find(t => t.idT == this.updatedTypeId)!;
    this.bookService.updateBook(this.currentBook).subscribe(b => {
      this.router.navigate(['books']);
    }
    );


  }


}
