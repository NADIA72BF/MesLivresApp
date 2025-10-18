import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Book } from '../model/book.model';
import { BookService } from '../services/book.service';
import { Type } from '../model/type.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-book.component.html',
})
export class AddBookComponent implements OnInit {
  newBook = new Book();
  types!: Type[];
  newIdT!: number;
  newType!: Type;
  message!: string;
  constructor(private bookService: BookService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.bookService.listeTypes().subscribe(t => {
      this.types = t._embedded.types;
      console.log(t);
    });
  }

  addBook() {
    this.newBook.type = this.types.find(t => t.idT == this.newIdT)!;
    this.bookService.addBook(this.newBook)
      .subscribe(l => {
        console.log(l);
        this.router.navigate(['books']);
      });
  }

}
