import {Component, OnInit} from '@angular/core';
import {User} from "../for/for.component";

@Component({
  selector: 'app-day2-control-flow',
  standalone: true,
  imports: [],
  templateUrl: './day2-control-flow.component.html',
  styleUrl: './day2-control-flow.component.css'
})
export class Day2ControlFlowComponent implements OnInit {
  loading = true;
  error = false;
  users: User[] = [];

  ngOnInit(): void {
    setTimeout(() => {
      this.loading = false;
    }, 5000);

    this.error = true;
    setTimeout(() => {
      this.error = false;
    }, 200);

    this.users = [];
  }

  private addUsers() {
    this.users = [
      {
        id: 1,
        name: "Harshal Ahire",
        email: "harshal@gmail.com"
      }, {
        id: 2,
        name: "John Doe",
        email: "johndoe@gmail.com"
      }, {
        id: 3,
        name: "Jane Smith",
        email: "janeS Smith"
      }
    ];
  }
}
