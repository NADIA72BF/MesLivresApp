import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Type } from '../model/type.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-types',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './update-types.component.html',
  styles: ``
})
export class UpdateTypesComponent implements OnInit {
  @Input()
  type!: Type;

  @Input()
  ajout:boolean=true;

  @Output()
  TypeUpdated = new EventEmitter<Type>();

  constructor() { }
  ngOnInit(): void {
    console.log("ngOnInit du composant UpdateType ", this.type);
  }
  saveType() {
    this.TypeUpdated.emit(this.type);
  }


}
