import { Component, OnInit } from '@angular/core';
import { BookService } from '../services/book.service';
import { Type } from '../model/type.model';
import{ UpdateTypesComponent } from '../update-types/update-types.component';


@Component({
  selector: 'app-liste-types',
  standalone: true,
  imports: [UpdateTypesComponent],
  templateUrl: './liste-types.component.html',
  styles: ``
})


export class ListeTypesComponent implements OnInit {

  types !: Type[];
  updatedT:Type = {"idT":null,"nomType":""};

  ajout:boolean=true;

  constructor(private bookService: BookService) { }

  ngOnInit(): void {
    this.bookService.listeTypes().
      subscribe(ts => {
        this.types = ts._embedded.types;
        console.log(ts);
      });
      this.chargerTypes();
  }

  chargerTypes(){
    this.bookService.listeTypes().
      subscribe(ts => {
        this.types = ts._embedded.types;
        console.log(ts);
      });
  }

  TypeUpdated(t: Type){
    console.log("Type recu du composant TypeUpdated ",t);
    this.bookService.AddType(t).subscribe(()=>
      this.chargerTypes());
  }

  updateType(t: Type){
    this.updatedT=t;
    this.ajout=false;
  } 

}
