import {Component, OnInit, signal} from '@angular/core';
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-for',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './for.component.html',
  styleUrl: './for.component.css'
})
export class ForComponent implements OnInit {
  users = signal<User[]>([]);
  isDisable: boolean= true;

  ngOnInit(): void {
    let newUsers: User[] = [
      {id: 1, name: 'John Doe1', email: 'abc1@gmail.com'},
      {id: 2, name: 'John Doe2', email: 'abc2@gmail.com'},
      {id: 3, name: 'John Doe3', email: 'abc3@gmail.com'}
    ];
    this.users.set(newUsers);
  }


  addUser() {
    let concat: User[] = [this.users()[0]].concat(this.users());
    this.users.set(concat);
  }
}

export interface User {
  id: number;
  name: string;
  email: string;
}
