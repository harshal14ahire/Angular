import {Component, inject, input, OnInit} from '@angular/core';
import {UsersService} from "../users.service";
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  ResolveFn,
  RouterLink,
  RouterOutlet,
  RouterStateSnapshot
} from "@angular/router";

@Component({
  selector: 'app-user-tasks',
  standalone: true,
  templateUrl: './user-tasks.component.html',
  styleUrl: './user-tasks.component.css',
  imports: [
    RouterOutlet,
    RouterLink
  ]
})
export class UserTasksComponent implements OnInit{
  ngOnInit(): void {
     this.activatedRoute.data.subscribe(
       data=> console.log("Router Data dynamic+Static" ,data)
     );
  }
  userId = input.required<string>();
  activatedRoute=inject(ActivatedRoute);
  userName = input.required<string>();

}

export const resolveUserName: ResolveFn<string> = (activatedRoute: ActivatedRouteSnapshot, routerState: RouterStateSnapshot) => {
  const userService = inject(UsersService);
  return userService.users.find((u) => u.id === activatedRoute.paramMap.get('userId'))?.name || '';
};
